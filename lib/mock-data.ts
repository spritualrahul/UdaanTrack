import {
  Airport,
  Airline,
  FlightData,
  PriceEntry,
  HotelDeal,
  ExchangeRates,
} from "./types";

// ──────────────────────────────────────
// Indian Airports (shown first)
// ──────────────────────────────────────

export const indianAirports: Airport[] = [
  { iata: "DEL", name: "Indira Gandhi International", city: "New Delhi", country: "India", lat: 28.5562, lon: 77.1000 },
  { iata: "BOM", name: "Chhatrapati Shivaji Maharaj International", city: "Mumbai", country: "India", lat: 19.0896, lon: 72.8656 },
  { iata: "BLR", name: "Kempegowda International", city: "Bengaluru", country: "India", lat: 13.1986, lon: 77.7066 },
  { iata: "HYD", name: "Rajiv Gandhi International", city: "Hyderabad", country: "India", lat: 17.2403, lon: 78.4294 },
  { iata: "MAA", name: "Chennai International", city: "Chennai", country: "India", lat: 12.9941, lon: 80.1709 },
  { iata: "CCU", name: "Netaji Subhas Chandra Bose International", city: "Kolkata", country: "India", lat: 22.6547, lon: 88.4467 },
  { iata: "GOI", name: "Manohar International", city: "Goa", country: "India", lat: 15.3808, lon: 73.8314 },
  { iata: "COK", name: "Cochin International", city: "Kochi", country: "India", lat: 10.1520, lon: 76.4019 },
  { iata: "JAI", name: "Jaipur International", city: "Jaipur", country: "India", lat: 26.8242, lon: 75.8122 },
  { iata: "AMD", name: "Sardar Vallabhbhai Patel International", city: "Ahmedabad", country: "India", lat: 23.0772, lon: 72.6347 },
  { iata: "PNQ", name: "Pune Airport", city: "Pune", country: "India", lat: 18.5822, lon: 73.9197 },
  { iata: "LKO", name: "Chaudhary Charan Singh International", city: "Lucknow", country: "India", lat: 26.7606, lon: 80.8893 },
];

export const internationalAirports: Airport[] = [
  { iata: "DXB", name: "Dubai International", city: "Dubai", country: "UAE", lat: 25.2532, lon: 55.3657 },
  { iata: "SIN", name: "Changi Airport", city: "Singapore", country: "Singapore", lat: 1.3644, lon: 103.9915 },
  { iata: "LHR", name: "Heathrow Airport", city: "London", country: "UK", lat: 51.4700, lon: -0.4543 },
  { iata: "JFK", name: "John F. Kennedy International", city: "New York", country: "USA", lat: 40.6413, lon: -73.7781 },
  { iata: "BKK", name: "Suvarnabhumi Airport", city: "Bangkok", country: "Thailand", lat: 13.6900, lon: 100.7501 },
  { iata: "KUL", name: "Kuala Lumpur International", city: "Kuala Lumpur", country: "Malaysia", lat: 2.7456, lon: 101.7099 },
];

export const allAirports: Airport[] = [...indianAirports, ...internationalAirports];

// ──────────────────────────────────────
// Airlines (Indian first)
// ──────────────────────────────────────

export const airlines: Airline[] = [
  { code: "6E", name: "IndiGo", color: "#3B6EB5", emoji: "🔵" },
  { code: "AI", name: "Air India", color: "#E4332D", emoji: "🔴" },
  { code: "SG", name: "SpiceJet", color: "#FF6600", emoji: "🟠" },
  { code: "UK", name: "Vistara", color: "#5C2D91", emoji: "🟣" },
  { code: "QP", name: "Akasa Air", color: "#FF6A1A", emoji: "🟡" },
  { code: "G8", name: "Go First", color: "#00573F", emoji: "🟢" },
  { code: "I5", name: "AirAsia India", color: "#FF0000", emoji: "🔴" },
  { code: "S5", name: "Star Air", color: "#0066B3", emoji: "🔵" },
  { code: "EK", name: "Emirates", color: "#D71A21", emoji: "✈" },
  { code: "EY", name: "Etihad Airways", color: "#BD8B27", emoji: "✈" },
  { code: "SQ", name: "Singapore Airlines", color: "#00256C", emoji: "✈" },
  { code: "BA", name: "British Airways", color: "#075AAA", emoji: "✈" },
];

// ──────────────────────────────────────
// Mock Flights
// ──────────────────────────────────────

export const mockFlights: Record<string, FlightData> = {
  "6E-302": {
    flightNumber: "6E-302",
    airline: airlines[0], // IndiGo
    aircraft: { model: "Airbus A320neo", registration: "VT-IST", age: "2.8 years" },
    departure: {
      airport: indianAirports[0], // DEL
      terminal: "Terminal 3",
      gate: "Gate 25A",
      scheduledTime: "12:15",
      actualTime: "12:31",
      delayMinutes: 16,
    },
    arrival: {
      airport: indianAirports[1], // BOM
      terminal: "Terminal 2",
      gate: "Gate 14",
      scheduledTime: "14:20",
      estimatedTime: "14:36",
    },
    status: "EN_ROUTE",
    statusReason: "Late incoming aircraft",
    progress: 58,
    duration: "2h 05m",
    remaining: "1h 04m",
    distance: "1,153 km",
    position: { lat: 23.2, lon: 76.8, altitude: 36000, speed: 462, heading: 194, timestamp: Date.now() },
    pnr: "6EKXYZ",
  },
  "AI-131": {
    flightNumber: "AI-131",
    airline: airlines[1], // Air India
    aircraft: { model: "Boeing 787-8 Dreamliner", registration: "VT-ANI", age: "5.1 years" },
    departure: {
      airport: indianAirports[0], // DEL
      terminal: "Terminal 3",
      gate: "Gate 32",
      scheduledTime: "09:30",
      actualTime: "09:30",
      delayMinutes: 0,
    },
    arrival: {
      airport: internationalAirports[0], // DXB
      terminal: "Terminal 1",
      gate: "Gate B12",
      scheduledTime: "11:30",
      estimatedTime: "11:25",
    },
    status: "EN_ROUTE",
    progress: 72,
    duration: "3h 30m",
    remaining: "0h 58m",
    distance: "2,208 km",
    position: { lat: 25.5, lon: 61.3, altitude: 38000, speed: 485, heading: 252, timestamp: Date.now() },
    pnr: "AIABCD",
  },
  "6E-456": {
    flightNumber: "6E-456",
    airline: airlines[0],
    aircraft: { model: "Airbus A321neo", registration: "VT-IUK", age: "1.2 years" },
    departure: {
      airport: indianAirports[2], // BLR
      terminal: "Terminal 1",
      gate: "Gate 8",
      scheduledTime: "16:00",
      actualTime: "16:00",
      delayMinutes: 0,
    },
    arrival: {
      airport: indianAirports[0], // DEL
      terminal: "Terminal 2",
      gate: "Gate 18B",
      scheduledTime: "18:45",
      estimatedTime: "18:40",
    },
    status: "ON_TIME",
    progress: 0,
    duration: "2h 45m",
    remaining: "2h 45m",
    distance: "1,745 km",
    position: { lat: 13.1986, lon: 77.7066, altitude: 0, speed: 0, heading: 0, timestamp: Date.now() },
  },
};

// PNR mapping
export const pnrMapping: Record<string, string> = {
  "6EKXYZ": "6E-302",
  AIABCD: "AI-131",
  "6EBLRD": "6E-456",
};

// ──────────────────────────────────────
// Price Comparison (DEL → BOM)
// ──────────────────────────────────────

export const mockPrices: PriceEntry[] = [
  { site: "MakeMyTrip", logo: "🟣", price: 3245, currency: "INR", isCheapest: true, affiliateUrl: "#", category: "indian" },
  { site: "Yatra", logo: "🔵", price: 3380, currency: "INR", isCheapest: false, affiliateUrl: "#", category: "indian" },
  { site: "Cleartrip", logo: "🟢", price: 3420, currency: "INR", isCheapest: false, affiliateUrl: "#", category: "indian" },
  { site: "EaseMyTrip", logo: "🟠", price: 3460, currency: "INR", isCheapest: false, affiliateUrl: "#", category: "indian" },
  { site: "Ixigo", logo: "🟡", price: 3510, currency: "INR", isCheapest: false, affiliateUrl: "#", category: "indian" },
  { site: "Skyscanner", logo: "✈", price: 3495, currency: "INR", isCheapest: false, affiliateUrl: "#", category: "international" },
  { site: "Kayak", logo: "✈", price: 3640, currency: "INR", isCheapest: false, affiliateUrl: "#", category: "international" },
  { site: "Expedia", logo: "✈", price: 3850, currency: "INR", isCheapest: false, affiliateUrl: "#", category: "international" },
];

// ──────────────────────────────────────
// Hotel Deals (Mumbai)
// ──────────────────────────────────────

export const mockHotels: Record<string, HotelDeal[]> = {
  Mumbai: [
    {
      id: "h1",
      name: "Taj Mahal Palace",
      location: "Mumbai",
      neighborhood: "Colaba",
      stars: 5,
      rating: 9.4,
      ratingText: "Exceptional",
      reviewCount: 8247,
      pricePerNight: 28000,
      currency: "INR",
      imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop",
      source: "Booking.com",
      affiliateUrl: "#",
    },
    {
      id: "h2",
      name: "Trident Nariman Point",
      location: "Mumbai",
      neighborhood: "Nariman Point",
      stars: 5,
      rating: 9.1,
      ratingText: "Wonderful",
      reviewCount: 5122,
      pricePerNight: 18000,
      currency: "INR",
      imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop",
      source: "MakeMyTrip",
      affiliateUrl: "#",
    },
    {
      id: "h3",
      name: "Novotel Mumbai Juhu Beach",
      location: "Mumbai",
      neighborhood: "Juhu Beach",
      stars: 4,
      rating: 8.6,
      ratingText: "Excellent",
      reviewCount: 3415,
      pricePerNight: 9500,
      originalPrice: 12000,
      currency: "INR",
      imageUrl: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop",
      source: "Booking.com",
      affiliateUrl: "#",
    },
    {
      id: "h4",
      name: "FabHotel Prime Andheri",
      location: "Mumbai",
      neighborhood: "Andheri East",
      stars: 3,
      rating: 7.8,
      ratingText: "Good",
      reviewCount: 1234,
      pricePerNight: 3200,
      currency: "INR",
      imageUrl: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&h=400&fit=crop",
      source: "Yatra",
      affiliateUrl: "#",
    },
    {
      id: "h5",
      name: "Zostel Mumbai",
      location: "Mumbai",
      neighborhood: "Bandra",
      stars: 3,
      rating: 8.2,
      ratingText: "Very Good",
      reviewCount: 2341,
      pricePerNight: 1200,
      currency: "INR",
      imageUrl: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&h=400&fit=crop",
      source: "Hostelworld",
      affiliateUrl: "#",
    },
    {
      id: "h6",
      name: "Lemon Tree Hotel Juhu",
      location: "Mumbai",
      neighborhood: "Juhu",
      stars: 4,
      rating: 8.0,
      ratingText: "Very Good",
      reviewCount: 1856,
      pricePerNight: 7800,
      originalPrice: 10200,
      currency: "INR",
      imageUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=400&fit=crop",
      source: "EaseMyTrip",
      affiliateUrl: "#",
    },
  ],
  Dubai: [
    {
      id: "d1",
      name: "Burj Al Arab",
      location: "Dubai",
      neighborhood: "Jumeirah",
      stars: 5,
      rating: 9.6,
      ratingText: "Exceptional",
      reviewCount: 12000,
      pricePerNight: 85000,
      currency: "INR",
      imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=400&fit=crop",
      source: "Booking.com",
      affiliateUrl: "#",
    },
    {
      id: "d2",
      name: "Atlantis The Palm",
      location: "Dubai",
      neighborhood: "Palm Jumeirah",
      stars: 5,
      rating: 9.2,
      ratingText: "Wonderful",
      reviewCount: 9800,
      pricePerNight: 42000,
      currency: "INR",
      imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop",
      source: "MakeMyTrip",
      affiliateUrl: "#",
    },
    {
      id: "d3",
      name: "Rove Downtown",
      location: "Dubai",
      neighborhood: "Downtown",
      stars: 3,
      rating: 8.5,
      ratingText: "Very Good",
      reviewCount: 4200,
      pricePerNight: 8500,
      currency: "INR",
      imageUrl: "https://images.unsplash.com/photo-1590490360182-c33d955b4a40?w=600&h=400&fit=crop",
      source: "Booking.com",
      affiliateUrl: "#",
    },
  ],
};

// ──────────────────────────────────────
// Exchange Rates (from INR)
// ──────────────────────────────────────

export const exchangeRates: ExchangeRates = {
  INR: 1,
  USD: 0.012,
  EUR: 0.011,
  GBP: 0.0095,
  AED: 0.044,
  SGD: 0.016,
};

export const currencySymbols: Record<string, string> = {
  INR: "₹",
  USD: "$",
  EUR: "€",
  GBP: "£",
  AED: "د.إ",
  SGD: "S$",
};

// ──────────────────────────────────────
// Popular Route Chips
// ──────────────────────────────────────

export const popularRoutes = [
  { from: "DEL", to: "BOM", label: "✈ DEL → BOM" },
  { from: "BLR", to: "DEL", label: "✈ BLR → DEL" },
  { from: "HYD", to: "CCU", label: "✈ HYD → CCU" },
  { from: "BOM", to: "GOI", label: "✈ BOM → GOI" },
  { from: "DEL", to: "DXB", label: "✈ DEL → DXB" },
  { from: "BOM", to: "SIN", label: "✈ BOM → SIN" },
];
