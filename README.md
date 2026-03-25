# SkyPulse ✈️

> **Track Any Flight. Compare Every Price.** — A premium flight tracking and price comparison platform with a stunning dark aerospace UI.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app works **fully with mock data**, no API keys needed.

## 🔑 API Keys (Optional)

Copy `.env.example` to `.env.local` and add your keys:

| API | Purpose | Get Key |
|-----|---------|---------|
| AviationStack | Flight tracking | [aviationstack.com](https://aviationstack.com) |
| OpenSky Network | Live aircraft (free, no key) | [opensky-network.org](https://opensky-network.org) |
| Amadeus | Price search | [developers.amadeus.com](https://developers.amadeus.com) |
| AeroDataBox | Schedules | [rapidapi.com](https://rapidapi.com/aedbx-aedbx/api/aerodatabox) |
| ExchangeRate API | Currency conversion | [exchangerate-api.com](https://exchangerate-api.com) |

## 📄 Pages

- **/** — Homepage with hero, search, features, FAQ
- **/track** — Flight tracker with interactive map
- **/track/[flightId]** — Live flight detail with timeline
- **/compare** — Price comparison across booking sites
- **/pnr** — PNR/booking status lookup (try: ABC123, XYZ789, WL4567)
- **/airports/[iata]** — Airport departures/arrivals board

## 🛠 Tech Stack

Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · Zustand · React Query · Leaflet · Recharts · Lucide Icons

## 🚀 Deploy

```bash
npm run build
# Deploy to Vercel: npx vercel
```
