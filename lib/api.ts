import { FlightData, FlightPosition } from "./types";
import { mockFlights, pnrMapping } from "./mock-data";

const API_BASE = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export async function fetchFlight(
  params: { pnr?: string; from?: string; to?: string }
): Promise<FlightData | null> {
  try {
    const searchParams = new URLSearchParams();
    if (params.pnr) searchParams.set("pnr", params.pnr);
    if (params.from) searchParams.set("from", params.from);
    if (params.to) searchParams.set("to", params.to);

    const res = await fetch(`${API_BASE}/api/flight?${searchParams.toString()}`);
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Fall back to mock
  }

  // Mock fallback
  if (params.pnr) {
    const flightId = pnrMapping[params.pnr.toUpperCase()];
    if (flightId) return mockFlights[flightId];
  }
  if (params.from && params.to) {
    const match = Object.values(mockFlights).find(
      (f) =>
        f.departure.airport.iata === params.from &&
        f.arrival.airport.iata === params.to
    );
    if (match) return match;
  }

  return mockFlights["6E-302"];
}

export async function fetchPosition(
  flightNumber: string
): Promise<FlightPosition | null> {
  try {
    const res = await fetch(
      `${API_BASE}/api/position?flight=${flightNumber}`
    );
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Fall back to mock
  }

  const flight = mockFlights[flightNumber];
  if (flight) {
    // Simulate slight position change
    return {
      ...flight.position,
      lat: flight.position.lat + (Math.random() - 0.5) * 0.05,
      lon: flight.position.lon + (Math.random() - 0.5) * 0.05,
      timestamp: Date.now(),
    };
  }

  return null;
}
