import { NextRequest, NextResponse } from "next/server";
import { mockFlights, pnrMapping, allAirports } from "@/lib/mock-data";
import { FlightData, FlightStatus } from "@/lib/types";

// ──────────────────────────────────────
// Real API integration — NO silent mock fallback
// ──────────────────────────────────────

async function fetchFromAviationStack(flightIata: string): Promise<FlightData | null> {
  const apiKey = process.env.AVIATIONSTACK_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(
      `https://api.aviationstack.com/v1/flights?access_key=${apiKey}&flight_iata=${flightIata}&limit=1`,
      { next: { revalidate: 60 } }
    );

    if (!res.ok) return null;
    const data = await res.json();
    const f = data?.data?.[0];
    if (!f) return null;

    let status: FlightStatus = "SCHEDULED";
    const fs = f.flight_status?.toLowerCase();
    if (fs === "active" || fs === "en-route") status = "EN_ROUTE";
    else if (fs === "landed") status = "LANDED";
    else if (fs === "cancelled") status = "CANCELLED";
    else if (fs === "scheduled") status = "ON_TIME";
    else if (fs === "delayed") status = "DELAYED";

    const depAirport = allAirports.find(a => a.iata === f.departure?.iata) || {
      iata: f.departure?.iata || "???",
      name: f.departure?.airport || "Unknown Airport",
      city: f.departure?.timezone?.split("/")[1]?.replace("_", " ") || "Unknown",
      country: "",
      lat: f.departure?.latitude || 0,
      lon: f.departure?.longitude || 0,
    };

    const arrAirport = allAirports.find(a => a.iata === f.arrival?.iata) || {
      iata: f.arrival?.iata || "???",
      name: f.arrival?.airport || "Unknown Airport",
      city: f.arrival?.timezone?.split("/")[1]?.replace("_", " ") || "Unknown",
      country: "",
      lat: f.arrival?.latitude || 0,
      lon: f.arrival?.longitude || 0,
    };

    const depScheduled = f.departure?.scheduled ? new Date(f.departure.scheduled) : null;
    const depActual = f.departure?.actual ? new Date(f.departure.actual) : null;
    const arrScheduled = f.arrival?.scheduled ? new Date(f.arrival.scheduled) : null;
    const arrEstimated = f.arrival?.estimated ? new Date(f.arrival.estimated) : arrScheduled;
    const delayMin = f.departure?.delay || 0;

    let progress = 0;
    if (status === "LANDED") progress = 100;
    else if (status === "EN_ROUTE" && depActual && arrEstimated) {
      const total = arrEstimated.getTime() - depActual.getTime();
      const elapsed = Date.now() - depActual.getTime();
      progress = Math.min(95, Math.max(5, Math.round((elapsed / total) * 100)));
    }

    let remaining = "—";
    if (arrEstimated && status === "EN_ROUTE") {
      const ms = arrEstimated.getTime() - Date.now();
      if (ms > 0) {
        const h = Math.floor(ms / 3600000);
        const m = Math.floor((ms % 3600000) / 60000);
        remaining = `${h}h ${m.toString().padStart(2, "0")}m`;
      }
    }

    let duration = "—";
    if (depScheduled && arrScheduled) {
      const ms = arrScheduled.getTime() - depScheduled.getTime();
      const h = Math.floor(ms / 3600000);
      const m = Math.floor((ms % 3600000) / 60000);
      duration = `${h}h ${m.toString().padStart(2, "0")}m`;
    }

    const formatTime = (d: Date | null) =>
      d ? d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }) : "—";

    return {
      flightNumber: f.flight?.iata || flightIata,
      airline: {
        code: f.airline?.iata || "??",
        name: f.airline?.name || "Unknown Airline",
        color: "#0EA5A0",
        emoji: "✈",
      },
      aircraft: {
        model: f.aircraft?.model || "Unknown",
        registration: f.aircraft?.registration || "—",
        age: "—",
      },
      departure: {
        airport: depAirport,
        terminal: f.departure?.terminal || "—",
        gate: f.departure?.gate ? `Gate ${f.departure.gate}` : "—",
        scheduledTime: formatTime(depScheduled),
        actualTime: formatTime(depActual),
        delayMinutes: delayMin,
      },
      arrival: {
        airport: arrAirport,
        terminal: f.arrival?.terminal || "—",
        gate: f.arrival?.gate ? `Gate ${f.arrival.gate}` : "—",
        scheduledTime: formatTime(arrScheduled),
        estimatedTime: formatTime(arrEstimated),
      },
      status,
      statusReason: delayMin > 0 ? "Late incoming aircraft" : undefined,
      progress,
      duration,
      remaining,
      distance: "—",
      position: {
        lat: f.live?.latitude || depAirport.lat,
        lon: f.live?.longitude || depAirport.lon,
        altitude: f.live?.altitude ? Math.round(f.live.altitude * 3.28084) : 0,
        speed: f.live?.speed_horizontal ? Math.round(f.live.speed_horizontal * 1.94384) : 0,
        heading: f.live?.direction || 0,
        timestamp: Date.now(),
      },
    };
  } catch (e) {
    console.error("AviationStack error:", e);
    return null;
  }
}

async function fetchFromAeroDataBox(flightIata: string): Promise<FlightData | null> {
  const apiKey = process.env.AERODATABOX_API_KEY;
  if (!apiKey) return null;

  try {
    const cleanFlight = flightIata.replace("-", "");
    const today = new Date().toISOString().split("T")[0];

    const res = await fetch(
      `https://aerodatabox.p.rapidapi.com/flights/number/${cleanFlight}/${today}?withAircraftImage=false&withLocation=true`,
      {
        headers: {
          "x-rapidapi-host": "aerodatabox.p.rapidapi.com",
          "x-rapidapi-key": apiKey,
        },
        next: { revalidate: 60 },
      }
    );

    if (!res.ok) return null;
    const flights = await res.json();
    const f = Array.isArray(flights) ? flights[0] : null;
    if (!f) return null;

    let status: FlightStatus = "SCHEDULED";
    const s = f.status?.toLowerCase() || "";
    if (s.includes("en route") || s.includes("airborne")) status = "EN_ROUTE";
    else if (s.includes("landed") || s.includes("arrived")) status = "LANDED";
    else if (s.includes("cancelled")) status = "CANCELLED";
    else if (s.includes("delayed")) status = "DELAYED";
    else if (s.includes("on time") || s.includes("expected")) status = "ON_TIME";

    const depAirport = allAirports.find(a => a.iata === f.departure?.airport?.iata) || {
      iata: f.departure?.airport?.iata || "???",
      name: f.departure?.airport?.name || "Unknown",
      city: f.departure?.airport?.municipalityName || "Unknown",
      country: "",
      lat: f.departure?.airport?.location?.lat || 0,
      lon: f.departure?.airport?.location?.lon || 0,
    };

    const arrAirport = allAirports.find(a => a.iata === f.arrival?.airport?.iata) || {
      iata: f.arrival?.airport?.iata || "???",
      name: f.arrival?.airport?.name || "Unknown",
      city: f.arrival?.airport?.municipalityName || "Unknown",
      country: "",
      lat: f.arrival?.airport?.location?.lat || 0,
      lon: f.arrival?.airport?.location?.lon || 0,
    };

    const formatTimeStr = (ts: string | undefined) => {
      if (!ts) return "—";
      try {
        return new Date(ts).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" });
      } catch { return "—"; }
    };

    const depTime = f.departure?.scheduledTime?.utc;
    const depActual = f.departure?.actualTime?.utc || f.departure?.revisedTime?.utc;
    const arrTime = f.arrival?.scheduledTime?.utc;
    const arrEst = f.arrival?.predictedTime?.utc || f.arrival?.revisedTime?.utc || arrTime;

    let progress = 0;
    if (status === "LANDED") progress = 100;
    else if (status === "EN_ROUTE" && depActual && arrEst) {
      const dep = new Date(depActual).getTime();
      const arr = new Date(arrEst).getTime();
      progress = Math.min(95, Math.max(5, Math.round(((Date.now() - dep) / (arr - dep)) * 100)));
    }

    let remaining = "—";
    if (arrEst && status === "EN_ROUTE") {
      const ms = new Date(arrEst).getTime() - Date.now();
      if (ms > 0) {
        const h = Math.floor(ms / 3600000);
        const m = Math.floor((ms % 3600000) / 60000);
        remaining = `${h}h ${m.toString().padStart(2, "0")}m`;
      }
    }

    let duration = "—";
    if (depTime && arrTime) {
      const ms = new Date(arrTime).getTime() - new Date(depTime).getTime();
      const h = Math.floor(ms / 3600000);
      const m = Math.floor((ms % 3600000) / 60000);
      duration = `${h}h ${m.toString().padStart(2, "0")}m`;
    }

    let delayMin = 0;
    if (depActual && depTime) {
      delayMin = Math.max(0, Math.round((new Date(depActual).getTime() - new Date(depTime).getTime()) / 60000));
    }

    return {
      flightNumber: f.number || flightIata,
      airline: {
        code: f.airline?.iata || "??",
        name: f.airline?.name || "Unknown",
        color: "#0EA5A0",
        emoji: "✈",
      },
      aircraft: {
        model: f.aircraft?.model || f.aircraft?.modeS || "Unknown",
        registration: f.aircraft?.reg || "—",
        age: "—",
      },
      departure: {
        airport: depAirport,
        terminal: f.departure?.terminal || "—",
        gate: f.departure?.gate ? `Gate ${f.departure.gate}` : "—",
        scheduledTime: formatTimeStr(depTime),
        actualTime: formatTimeStr(depActual),
        delayMinutes: delayMin,
      },
      arrival: {
        airport: arrAirport,
        terminal: f.arrival?.terminal || "—",
        gate: f.arrival?.gate ? `Gate ${f.arrival.gate}` : "—",
        scheduledTime: formatTimeStr(arrTime),
        estimatedTime: formatTimeStr(arrEst),
      },
      status,
      statusReason: delayMin > 15 ? "Delayed departure" : undefined,
      progress,
      duration,
      remaining,
      distance: "—",
      position: {
        lat: f.location?.lat || f.greatCircleDistance?.midPoint?.lat || depAirport.lat,
        lon: f.location?.lon || f.greatCircleDistance?.midPoint?.lon || depAirport.lon,
        altitude: f.location?.alt ? Math.round(f.location.alt * 3.28084) : 0,
        speed: 0,
        heading: 0,
        timestamp: Date.now(),
      },
    };
  } catch (e) {
    console.error("AeroDataBox error:", e);
    return null;
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const pnr = searchParams.get("pnr");
  const from = searchParams.get("from");
  const to = searchParams.get("to");

  // ── Determine the flight identifier ──
  let flightIata = "";

  if (pnr) {
    const upper = pnr.toUpperCase().trim();
    // Check demo PNRs first
    const mockFlightId = pnrMapping[upper];
    if (mockFlightId) {
      return NextResponse.json(mockFlights[mockFlightId]);
    }
    flightIata = upper;
  }

  if (from && to) {
    // For route search, check mock first
    const mockMatch = Object.values(mockFlights).find(
      f => f.departure.airport.iata === from.toUpperCase() && f.arrival.airport.iata === to.toUpperCase()
    );
    if (mockMatch) return NextResponse.json(mockMatch);
  }

  // ── Try real APIs (no silent mock fallback) ──
  if (flightIata) {
    // Try AviationStack
    const avResult = await fetchFromAviationStack(flightIata);
    if (avResult) return NextResponse.json(avResult);

    // Try AeroDataBox
    const adResult = await fetchFromAeroDataBox(flightIata);
    if (adResult) return NextResponse.json(adResult);
  }

  // ── No data found → return error ──
  return NextResponse.json(
    { error: "Flight not found. Please check the flight number (e.g., 6E302, AI101, UK945) and try again." },
    { status: 404 }
  );
}
