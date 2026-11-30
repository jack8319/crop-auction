"use client";

import { useState } from "react";

export default function AuctionCard({ crop, price }) {
  const [currentPrice, setCurrentPrice] = useState(price);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (Number(amount) < currentPrice + 50) {
      setError(`Bid at least ₹${currentPrice + 50}`);
      return;
    }
    setCurrentPrice(Number(amount));
    setAmount("");
    setError("");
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