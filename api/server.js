import http from "node:http";
import express from "express";
import cors from "cors";
import pg from "pg";
import Redis from "ioredis";
import { Server } from "socket.io";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const redis = process.env.REDIS_URL ? new Redis(process.env.REDIS_URL) : null;
redis?.on("error", (e) => console.error("Redis error:", e.message));

async function cacheGet(key) {
  try {
    return redis ? await redis.get(key) : null;
  } catch {
    return null;
  }
}
async function cacheSet(key, value) {
  try {
    if (redis) await redis.set(key, value, "EX", 30);
  } catch {}
}
async function cacheClear(key) {
  try {
    if (redis) await redis.del(key);
  } catch {}
}

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.get("/auctions", async (req, res) => {
  const cached = await cacheGet("auctions");
  if (cached) {
    console.log("cache hit");
    return res.json(JSON.parse(cached));
  }
  console.log("cache miss");
  const { rows } = await pool.query("SELECT * FROM auctions ORDER BY id");
  await cacheSet("auctions", JSON.stringify(rows));
  res.json(rows);
});

app.post("/auctions/:id/bids", async (req, res) => {
  const id = Number(req.params.id);
  const amount = Number(req.body?.amount);
  if (!Number.isInteger(id) || !Number.isInteger(amount)) {
    return res.status(400).json({ error: "Invalid bid" });
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rows } = await client.query(
      "UPDATE auctions SET price = $1 WHERE id = $2 AND price + 50 <= $1 RETURNING *",
      [amount, id]
    );
    if (rows.length === 0) {
      await client.query("ROLLBACK");
      return res.status(400).json({ error: "Bid at least ₹50 above the current price" });
    }
    await client.query("INSERT INTO bids (auction_id, amount) VALUES ($1, $2)", [id, amount]);
    await client.query("COMMIT");
    await cacheClear("auctions"); // the cached list is now out of date
    io.emit("bid", rows[0]);
    res.status(201).json(rows[0]);
  } catch (error) {
    await client.query("ROLLBACK");
    console.error(error);
    res.status(500).json({ error: "Server error" });
  } finally {
    client.release();
  }
});

server.listen(process.env.PORT || 4000, () => console.log("API running"));