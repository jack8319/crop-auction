import { useState } from "react";

const auctions = [
  { id: 1, crop: "Wheat", price: 2400 },
  { id: 2, crop: "Millet", price: 2500 },
  { id: 3, crop: "Rice", price: 3100 },
];

function AuctionCard({ crop, price }) {
  const [currentPrice, setCurrentPrice] = useState(price);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // stop the page reloading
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

export default function App() {
  return (
    <main>
      <h1>Crop Auctions</h1>
      <ul>
        {auctions.map((a) => (
          <AuctionCard key={a.id} crop={a.crop} price={a.price} />
        ))}
      </ul>
    </main>
  );
}