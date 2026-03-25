import { NextRequest, NextResponse } from "next/server";
import { mockFlights } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const flightNumber = searchParams.get("flight");

  if (!flightNumber) {
    return NextResponse.json({ error: "Missing flight parameter" }, { status: 400 });
  }

  // Try OpenSky Network
  try {
    const res = await fetch(
      "https://opensky-network.org/api/states/all",
      { next: { revalidate: 15 } }
    );
    if (res.ok) {
      const data = await res.json();
      const callsign = flightNumber.replace("-", "").toUpperCase();
      const state = data?.states?.find(
        (s: string[]) => s[1]?.trim().toUpperCase() === callsign
      );
      if (state) {
        return NextResponse.json({
          lat: state[6],
          lon: state[5],
          altitude: Math.round((state[7] || 0) * 3.28084), // meters to feet
          speed: Math.round((state[9] || 0) * 1.94384), // m/s to knots
          heading: Math.round(state[10] || 0),
          timestamp: Date.now(),
        });
      }
    }
  } catch {
    // Fall through to mock
  }

  // Mock fallback
  const flight = mockFlights[flightNumber];
  if (flight) {
    return NextResponse.json({
      ...flight.position,
      lat: flight.position.lat + (Math.random() - 0.5) * 0.03,
      lon: flight.position.lon + (Math.random() - 0.5) * 0.03,
      timestamp: Date.now(),
    });
  }

  return NextResponse.json({ error: "Flight not found" }, { status: 404 });
}
