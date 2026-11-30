import AuctionCard from "./AuctionCard";

const auctions = [
  { id: 1, crop: "Wheat", price: 2400 },
  { id: 2, crop: "Millet", price: 2500 },
  { id: 3, crop: "Rice", price: 3100 },
];

export default function Home() {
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