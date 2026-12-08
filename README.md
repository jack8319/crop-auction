# Crop Auction

A live crop auction app where users place bids and everyone sees new prices instantly.

**Live demo:** [your Vercel link] (the API runs on a free plan, so the first load can take about a minute)

## Stack
- Front end: Next.js (React), deployed on Vercel
- API: Node.js, Express, Socket.IO, deployed on Render
- Database: PostgreSQL (Neon)
- Cache: Redis (Upstash)
- Tests and CI: Node test runner, GitHub Actions
- Docker: Dockerfile for the API

## How bidding works
A bid is accepted only if it is at least ₹50 above the current price. The API checks this with a conditional SQL `UPDATE` inside a transaction, so two simultaneous bids cannot both win. After the commit, the new price is sent to all browsers with Socket.IO.

## Run locally
1. In `api`, create `.env` with `DATABASE_URL` (and optionally `REDIS_URL`), then run `npm install` and `node --env-file=.env server.js`
2. In `next-app`, run `npm install` and `npm run dev`
3. Open http://localhost:3000

## Next steps
- Login for bidders
- Socket.IO Redis adapter for several servers
- Automatic auction end times