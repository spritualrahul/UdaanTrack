// ──────────────────────────────────────
// UdaanTrack — Type Definitions
// ──────────────────────────────────────

export interface Airport {
  iata: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lon: number;
}

export interface Airline {
  code: string;
  name: string;
  color: string;
  emoji: string;
}

export type FlightStatus =
  | "ON_TIME"
  | "DELAYED"
  | "EN_ROUTE"
  | "LANDED"
  | "CANCELLED"
  | "SCHEDULED";

export interface FlightPosition {
  lat: number;
  lon: number;
  altitude: number; // feet
  speed: number; // knots
  heading: number;
  timestamp: number;
}

export interface FlightData {
  flightNumber: string;
  airline: Airline;
  aircraft: {
    model: string;
    registration: string;
    age: string;
  };
  departure: {
    airport: Airport;
    terminal: string;
    gate: string;
    scheduledTime: string;
    actualTime: string;
    delayMinutes: number;
  };
  arrival: {
    airport: Airport;
    terminal: string;
    gate: string;
    scheduledTime: string;
    estimatedTime: string;
  };
  status: FlightStatus;
  statusReason?: string;
  progress: number; // 0-100
  duration: string; // e.g. "2h 05m"
  remaining: string; // e.g. "1h 04m"
  distance: string; // e.g. "1,153 km"
  position: FlightPosition;
  pnr?: string;
}

export interface PriceEntry {
  site: string;
  logo: string;
  price: number; // in INR
  currency: string;
  isCheapest: boolean;
  affiliateUrl: string;
  category: "indian" | "international";
}

export interface HotelDeal {
  id: string;
  name: string;
  location: string;
  neighborhood: string;
  stars: number;
  rating: number;
  ratingText: string;
  reviewCount: number;
  pricePerNight: number;
  originalPrice?: number;
  currency: string;
  imageUrl: string;
  source: string;
  affiliateUrl: string;
}

export type Currency = "INR" | "USD" | "EUR" | "GBP" | "AED" | "SGD";
export type Language = "en" | "hi";

export interface ExchangeRates {
  [key: string]: number;
}

export interface SearchState {
  mode: "pnr" | "route";
  pnr: string;
  airline: string;
  from: string;
  to: string;
  date: string;
  isLoading: boolean;
  hasSearched: boolean;
  error: string;
}

export interface AppStore {
  language: Language;
  currency: Currency;
  flight: FlightData | null;
  search: SearchState;
  prices: PriceEntry[];
  hotels: HotelDeal[];
  setLanguage: (lang: Language) => void;
  setCurrency: (c: Currency) => void;
  setFlight: (f: FlightData | null) => void;
  setSearch: (s: Partial<SearchState>) => void;
  setPrices: (p: PriceEntry[]) => void;
  setHotels: (h: HotelDeal[]) => void;
  searchFlight: () => Promise<void>;
}
