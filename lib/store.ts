import { create } from "zustand";
import { AppStore, Language, Currency, SearchState, FlightData } from "./types";
import { mockFlights, mockPrices, mockHotels, pnrMapping } from "./mock-data";

export const useStore = create<AppStore>((set, get) => ({
  language: "en" as Language,
  currency: "INR" as Currency,
  flight: null,
  search: {
    mode: "pnr",
    pnr: "",
    airline: "",
    from: "",
    to: "",
    date: "",
    isLoading: false,
    hasSearched: false,
    error: "",
  },
  prices: [],
  hotels: [],

  setLanguage: (language) => {
    set({ language });
    if (typeof window !== "undefined") {
      localStorage.setItem("udaantrack-lang", language);
    }
  },

  setCurrency: (currency) => {
    set({ currency });
    if (typeof window !== "undefined") {
      localStorage.setItem("udaantrack-currency", currency);
    }
  },

  setFlight: (flight) => set({ flight }),

  setSearch: (partial) =>
    set((state) => ({
      search: { ...state.search, ...partial },
    })),

  setPrices: (prices) => set({ prices }),
  setHotels: (hotels) => set({ hotels }),

  searchFlight: async () => {
    const { search } = get();

    // ── Validation ──
    if (search.mode === "pnr") {
      const pnr = search.pnr.trim();
      if (!pnr) {
        set((s) => ({ search: { ...s.search, error: "Please enter a PNR number or flight number" } }));
        return;
      }
      if (pnr.length < 3) {
        set((s) => ({ search: { ...s.search, error: "PNR or flight number must be at least 3 characters" } }));
        return;
      }
    } else {
      if (!search.from || !search.to) {
        set((s) => ({ search: { ...s.search, error: "Please select both departure and arrival airports" } }));
        return;
      }
      if (search.from === search.to) {
        set((s) => ({ search: { ...s.search, error: "Departure and arrival airports cannot be the same" } }));
        return;
      }
    }

    set((s) => ({ search: { ...s.search, isLoading: true, error: "" } }));

    try {
      // Build query for real API
      const params = new URLSearchParams();
      if (search.mode === "pnr" && search.pnr) {
        params.set("pnr", search.pnr.toUpperCase().trim());
      } else if (search.mode === "route" && search.from && search.to) {
        params.set("from", search.from);
        params.set("to", search.to);
      }

      const res = await fetch(`/api/flight?${params.toString()}`);
      const data = await res.json();

      if (!res.ok || data.error) {
        set((s) => ({
          search: {
            ...s.search,
            isLoading: false,
            hasSearched: false,
            error: data.error || "Flight not found. Please check the flight number and try again.",
          },
        }));
        return;
      }

      const flightData: FlightData = data;

      // Get hotels for arrival city
      const arrivalCity = flightData.arrival.airport.city;
      const cityHotels = mockHotels[arrivalCity] || mockHotels["Mumbai"] || [];

      set({
        flight: flightData,
        prices: mockPrices,
        hotels: cityHotels,
        search: { ...get().search, isLoading: false, hasSearched: true, error: "" },
      });
    } catch (error) {
      console.error("Search error:", error);
      set((s) => ({
        search: {
          ...s.search,
          isLoading: false,
          hasSearched: false,
          error: "Network error. Please check your connection and try again.",
        },
      }));
    }
  },
}));
