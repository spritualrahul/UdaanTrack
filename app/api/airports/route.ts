import { NextRequest, NextResponse } from "next/server";

// Search airports using AeroDataBox API
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q");

  if (!query || query.length < 2) {
    return NextResponse.json([]);
  }

  const apiKey = process.env.AERODATABOX_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "API key not configured" }, { status: 500 });
  }

  try {
    const res = await fetch(
      `https://aerodatabox.p.rapidapi.com/airports/search/term?q=${encodeURIComponent(query)}&limit=10`,
      {
        headers: {
          "x-rapidapi-host": "aerodatabox.p.rapidapi.com",
          "x-rapidapi-key": apiKey,
        },
        next: { revalidate: 3600 }, // cache 1 hour
      }
    );

    if (!res.ok) {
      console.error("AeroDataBox airport search error:", res.status);
      return NextResponse.json([]);
    }

    const data = await res.json();
    const items = data.items || data || [];

    const airports = items
      .filter((a: any) => a.iata && a.iata.length === 3)
      .map((a: any) => ({
        iata: a.iata,
        name: a.name || a.shortName || "",
        city: a.municipalityName || a.location?.city || "",
        country: a.countryCode || a.country?.code || "",
        lat: a.location?.lat || 0,
        lon: a.location?.lon || 0,
      }));

    return NextResponse.json(airports);
  } catch (e) {
    console.error("Airport search error:", e);
    return NextResponse.json([]);
  }
}
