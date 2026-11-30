import AuctionCard from "./AuctionCard";

export default async function Home() {
  const res = await fetch("http://localhost:4000/auctions", { cache: "no-store" });
  if (!res.ok) throw new Error("Could not load auctions");
  const auctions = await res.json();

  return (
    <main>
      <h1>Crop Auctions</h1>
      <ul>
        {auctions.map((a) => (
          <AuctionCard key={a.id} id={a.id} crop={a.crop} price={a.price} />
        ))}
      </ul>
    </main>
  );
}