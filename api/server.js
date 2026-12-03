import http from "node:http";
import express from "express";
import cors from "cors";
import pg from "pg";
import { Server } from "socket.io";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.get("/auctions", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM auctions ORDER BY id");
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
    io.emit("bid", rows[0]); // tell every connected browser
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