import express from "express";
import cors from "cors";

const app = express();
app.use(cors());          // lets your front end call this API
app.use(express.json());  // reads JSON request bodies

const auctions = [
  { id: 1, crop: "Wheat", price: 2400 },
  { id: 2, crop: "Millet", price: 2500 },
  { id: 3, crop: "Rice", price: 3100 },
];

app.get("/auctions", (req, res) => res.json(auctions));

app.post("/auctions/:id/bids", (req, res) => {
  const auction = auctions.find((a) => a.id === Number(req.params.id));
  if (!auction) return res.status(404).json({ error: "Auction not found" });

  const amount = Number(req.body?.amount);
  if (!Number.isFinite(amount) || amount < auction.price + 50) {
    return res.status(400).json({ error: `Bid at least ₹${auction.price + 50}` });
  }

  auction.price = amount;
  res.status(201).json(auction);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));