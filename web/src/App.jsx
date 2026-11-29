import { useState, useEffect } from "react";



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
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/auctions.json");
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        setAuctions(await res.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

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