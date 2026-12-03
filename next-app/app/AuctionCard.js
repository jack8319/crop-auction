"use client";

import { useState, useEffect } from "react";
import { io } from "socket.io-client";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function AuctionCard({ id, crop, price }) {
  const [currentPrice, setCurrentPrice] = useState(price);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const socket = io(API);
    socket.on("bid", (auction) => {
      if (auction.id === id) setCurrentPrice(auction.price);
    });
    return () => socket.disconnect();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/auctions/${id}/bids`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: Number(amount) }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error);
        return;
      }
      setCurrentPrice(data.price);
      setAmount("");
      setError("");
    } catch {
      setError("Could not reach the server");
    }
  }

  return (
    <li>
      {crop}: ₹{currentPrice}
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Your bid"
        />
        <button>Bid</button>
      </form>
      {error && <p>{error}</p>}
    </li>
  );
}