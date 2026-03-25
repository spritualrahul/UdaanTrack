"use client";

import { useStore } from "@/lib/store";
import Navbar from "@/components/Navbar";
import HeroSearch from "@/components/HeroSearch";
import FlightResultCard from "@/components/FlightResultCard";
import FlightDetails from "@/components/FlightDetails";
import PriceComparison from "@/components/PriceComparison";
import HotelDeals from "@/components/HotelDeals";
import AdSlot from "@/components/AdSlot";
import CloudDivider from "@/components/CloudDivider";
import Footer from "@/components/Footer";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";

// SSR-disabled 3D globe
const FlightGlobe = dynamic(() => import("@/components/FlightGlobe"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] rounded-card shimmer-bg flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl mb-3 animate-bounce">🌍</div>
        <p className="font-poppins text-sm text-text-mid">Loading 3D Globe...</p>
      </div>
    </div>
  ),
});

export default function Home() {
  const { flight, prices, hotels, search } = useStore();

  return (
    <main className="min-h-screen bg-sky-dawn">
      <Navbar />

      {/* Hero + Search */}
      <HeroSearch />

      {/* Results (appear after search) */}
      <AnimatePresence>
        {search.hasSearched && flight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Ad Slot 1 */}
            <AdSlot id="top-banner" size="banner" />

            {/* Cloud divider */}
            <CloudDivider from="#D6F5F4" to="#FFFFFF" />

            {/* Flight Results Section */}
            <section className="bg-white py-10 md:py-14 px-4">
              <div className="max-w-[900px] mx-auto space-y-6">
                {/* Status Header */}
                <FlightResultCard flight={flight} />

                {/* 3D Globe Tracker */}
                <FlightGlobe flight={flight} />

                {/* Flight Details */}
                <FlightDetails flight={flight} />
              </div>
            </section>

            {/* Ad Slot 2 */}
            <AdSlot id="mid-rect" size="rect" />

            {/* Cloud divider */}
            <CloudDivider from="#FFFFFF" to="#FFFBF5" />

            {/* Price Comparison */}
            <PriceComparison
              prices={prices}
              flight={{
                from: flight.departure.airport.iata,
                to: flight.arrival.airport.iata,
              }}
            />

            {/* Cloud divider */}
            <CloudDivider from="#FFFBF5" to="#F0FDFB" />

            {/* Hotels */}
            <HotelDeals hotels={hotels} city={flight.arrival.airport.city} />

            {/* Ad Slot 3 */}
            <AdSlot id="bottom-banner" size="banner" />

            {/* Cloud divider to footer */}
            <CloudDivider from="#F0FDFB" to="#2D3142" />

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Show footer even before search, with a simpler look */}
      {!search.hasSearched && <Footer />}
    </main>
  );
}
