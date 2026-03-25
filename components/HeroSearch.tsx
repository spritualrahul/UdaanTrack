"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRightLeft, CalendarDays, Loader2, Plane, AlertCircle } from "lucide-react";
import { useStore } from "@/lib/store";
import { useTranslation } from "@/lib/translations";
import { airlines, popularRoutes } from "@/lib/mock-data";
import { Airport } from "@/lib/types";

export default function HeroSearch() {
  const { search, setSearch, searchFlight, language } = useStore();
  const t = useTranslation(language);
  const [airportSuggestions, setAirportSuggestions] = useState<Airport[]>([]);
  const [activeField, setActiveField] = useState<"from" | "to" | null>(null);
  const [isLoadingAirports, setIsLoadingAirports] = useState(false);
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Real airport search with debounce
  const searchAirports = useCallback((query: string) => {
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);

    if (query.length < 2) {
      setAirportSuggestions([]);
      return;
    }

    setIsLoadingAirports(true);
    searchTimeoutRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/airports?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        if (Array.isArray(data)) {
          setAirportSuggestions(data);
        }
      } catch (e) {
        console.error("Airport search error:", e);
      } finally {
        setIsLoadingAirports(false);
      }
    }, 300); // 300ms debounce
  }, []);

  const handleAirportInput = (value: string, field: "from" | "to") => {
    setSearch({ [field]: value });
    setActiveField(field);
    searchAirports(value);
  };

  const selectAirport = (iata: string) => {
    if (activeField) {
      setSearch({ [activeField]: iata });
      setAirportSuggestions([]);
      setActiveField(null);
    }
  };

  const swapCities = () => {
    const { from, to } = search;
    setSearch({ from: to, to: from });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    searchFlight();
  };

  const handlePopularRoute = (from: string, to: string) => {
    setSearch({ mode: "route", from, to, error: "" });
    setTimeout(() => searchFlight(), 100);
  };

  const clearError = () => {
    setSearch({ error: "" });
  };

  return (
    <section id="hero" className="relative min-h-screen hero-gradient dot-pattern flex flex-col items-center justify-center pt-20 pb-12 px-4 overflow-hidden">
      {/* Floating clouds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="cloud-shape animate-cloud-drift"
            style={{
              width: 60 + i * 35,
              height: 25 + i * 10,
              top: `${5 + (i * 12) % 80}%`,
              left: `-${80 + i * 40}px`,
              animationDelay: `${i * 6}s`,
              animationDuration: `${35 + i * 8}s`,
              opacity: 0.2 + (i % 3) * 0.1,
            }}
          />
        ))}
      </div>

      {/* Plane icon */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative mb-8"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-peacock/10 animate-glow-pulse" />
        </div>
        <motion.div
          animate={{ x: [0, 20, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute -left-8 top-4 text-3xl opacity-30"
        >☁️</motion.div>
        <motion.div
          animate={{ x: [0, -15, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          className="absolute -right-6 top-6 text-2xl opacity-20"
        >☁️</motion.div>
        <div className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-peacock to-peacock-dark flex items-center justify-center shadow-lg">
          <Plane size={40} className="text-white -rotate-45" strokeWidth={2} fill="white" fillOpacity={0.2} />
        </div>
      </motion.div>

      {/* Heading */}
      <motion.h1
        className="font-nunito font-extrabold text-3xl md:text-[52px] text-text-dark text-center leading-tight mb-3"
      >
        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          {t.heroTitle}
        </motion.span>
        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-saffron">
          {t.heroTitleHighlight}
        </motion.span>
        <motion.span initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7, type: "spring" }}>
          {" "}✈️
        </motion.span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="font-poppins text-sm md:text-base text-text-mid text-center max-w-md mb-8"
      >
        {t.heroSubtitle}
      </motion.p>

      {/* Search Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 80 }}
        className="w-full max-w-[660px] glass-card rounded-[28px] p-6 md:p-9 relative"
      >
        <div className="absolute top-0 left-8 right-8 h-1 rounded-b-full bg-gradient-to-r from-peacock via-saffron to-rose opacity-60" />

        {/* Tab Switcher */}
        <div className="relative flex bg-peacock-light/40 rounded-pill p-1 mb-7">
          <motion.div
            className="absolute top-1 bottom-1 rounded-pill bg-peacock shadow-md"
            animate={{ left: search.mode === "pnr" ? "4px" : "50%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{ width: "calc(50% - 4px)" }}
          />
          <button
            onClick={() => { setSearch({ mode: "pnr", error: "" }); }}
            className={`relative z-10 flex-1 py-2.5 rounded-pill text-sm font-poppins font-medium transition-colors duration-200 ${
              search.mode === "pnr" ? "text-white" : "text-text-mid"
            }`}
          >{t.trackByPnr}</button>
          <button
            onClick={() => { setSearch({ mode: "route", error: "" }); }}
            className={`relative z-10 flex-1 py-2.5 rounded-pill text-sm font-poppins font-medium transition-colors duration-200 ${
              search.mode === "route" ? "text-white" : "text-text-mid"
            }`}
          >{t.byRoute}</button>
        </div>

        {/* Error message */}
        <AnimatePresence>
          {search.error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 overflow-hidden"
            >
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-red-50 border border-red-200">
                <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
                <p className="font-poppins text-sm text-red-600">{search.error}</p>
                <button onClick={clearError} className="ml-auto text-red-400 hover:text-red-600 text-sm font-bold">✕</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {search.mode === "pnr" ? (
              <motion.div
                key="pnr"
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <div>
                  <label className="font-poppins text-xs font-medium text-text-mid mb-1.5 block">{t.enterPnr}</label>
                  <input
                    value={search.pnr}
                    onChange={(e) => { setSearch({ pnr: e.target.value.toUpperCase(), error: "" }); }}
                    placeholder={t.pnrPlaceholder}
                    className="glass-input text-lg uppercase"
                  />
                  <p className="font-poppins text-[10px] text-text-light mt-1 ml-1">
                    Try: 6EKXYZ (demo) or enter real flight number like 6E302, AI101
                  </p>
                </div>
                <div>
                  <label className="font-poppins text-xs font-medium text-text-mid mb-1.5 block">{t.selectAirline}</label>
                  <select
                    value={search.airline}
                    onChange={(e) => setSearch({ airline: e.target.value })}
                    className="glass-input font-poppins"
                  >
                    <option value="">{t.anyAirline}</option>
                    {airlines.map((a) => (
                      <option key={a.code} value={a.code}>{a.emoji} {a.name} ({a.code})</option>
                    ))}
                  </select>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="route"
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <div className="flex items-start gap-2">
                  <div className="flex-1 relative">
                    <label className="font-poppins text-xs font-medium text-text-mid mb-1.5 block">{t.from}</label>
                    <input
                      value={search.from}
                      onChange={(e) => handleAirportInput(e.target.value.toUpperCase(), "from")}
                      onFocus={() => { if (search.from.length >= 2) searchAirports(search.from); setActiveField("from"); }}
                      onBlur={() => setTimeout(() => setActiveField(null), 250)}
                      placeholder="DEL, Ranchi, Patna..."
                      className="glass-input uppercase"
                    />
                    {activeField === "from" && (airportSuggestions.length > 0 || isLoadingAirports) && (
                      <div className="absolute z-30 top-full mt-1 w-full bg-white/95 backdrop-blur-lg rounded-card shadow-soft border border-peacock-light/30 max-h-52 overflow-y-auto">
                        {isLoadingAirports ? (
                          <div className="px-4 py-3 text-center">
                            <Loader2 size={16} className="animate-spin text-peacock mx-auto" />
                            <p className="font-poppins text-xs text-text-mid mt-1">Searching airports...</p>
                          </div>
                        ) : (
                          airportSuggestions.map((a) => (
                            <button
                              key={a.iata}
                              type="button"
                              onMouseDown={() => selectAirport(a.iata)}
                              className="w-full px-4 py-2.5 text-left hover:bg-peacock-light/50 transition-colors flex items-center gap-2"
                            >
                              <span className="font-baloo font-bold text-peacock text-sm w-10">{a.iata}</span>
                              <span className="font-poppins text-xs text-text-mid truncate">{a.city} — {a.name}</span>
                              <span className="font-poppins text-[10px] text-text-light ml-auto">{a.country}</span>
                            </button>
                          ))
                        )}
                      </div>
                    )}
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ rotate: 180 }}
                    onClick={swapCities}
                    className="mt-7 w-10 h-10 rounded-full bg-gradient-to-br from-peacock to-peacock-dark flex items-center justify-center text-white shadow-md flex-shrink-0"
                  >
                    <ArrowRightLeft size={16} />
                  </motion.button>

                  <div className="flex-1 relative">
                    <label className="font-poppins text-xs font-medium text-text-mid mb-1.5 block">{t.to}</label>
                    <input
                      value={search.to}
                      onChange={(e) => handleAirportInput(e.target.value.toUpperCase(), "to")}
                      onFocus={() => { if (search.to.length >= 2) searchAirports(search.to); setActiveField("to"); }}
                      onBlur={() => setTimeout(() => setActiveField(null), 250)}
                      placeholder="BOM, Kolkata..."
                      className="glass-input uppercase"
                    />
                    {activeField === "to" && (airportSuggestions.length > 0 || isLoadingAirports) && (
                      <div className="absolute z-30 top-full mt-1 w-full bg-white/95 backdrop-blur-lg rounded-card shadow-soft border border-peacock-light/30 max-h-52 overflow-y-auto">
                        {isLoadingAirports ? (
                          <div className="px-4 py-3 text-center">
                            <Loader2 size={16} className="animate-spin text-peacock mx-auto" />
                            <p className="font-poppins text-xs text-text-mid mt-1">Searching airports...</p>
                          </div>
                        ) : (
                          airportSuggestions.map((a) => (
                            <button
                              key={a.iata}
                              type="button"
                              onMouseDown={() => selectAirport(a.iata)}
                              className="w-full px-4 py-2.5 text-left hover:bg-peacock-light/50 transition-colors flex items-center gap-2"
                            >
                              <span className="font-baloo font-bold text-peacock text-sm w-10">{a.iata}</span>
                              <span className="font-poppins text-xs text-text-mid truncate">{a.city} — {a.name}</span>
                              <span className="font-poppins text-[10px] text-text-light ml-auto">{a.country}</span>
                            </button>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="font-poppins text-xs font-medium text-text-mid mb-1.5 block">
                    <CalendarDays size={12} className="inline mr-1" /> {t.date}
                  </label>
                  <input
                    type="date"
                    value={search.date}
                    onChange={(e) => setSearch({ date: e.target.value })}
                    className="glass-input font-poppins"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={search.isLoading}
            className="btn-saffron mt-6 flex items-center justify-center gap-2"
          >
            {search.isLoading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                {t.searching}
              </>
            ) : (
              t.checkStatus
            )}
          </motion.button>
        </form>
      </motion.div>

      {/* Popular routes */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
        className="mt-7 flex flex-wrap justify-center gap-2.5"
      >
        {popularRoutes.map((route, i) => (
          <motion.button
            key={route.label}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.08 }}
            whileHover={{ scale: 1.05, backgroundColor: "#0EA5A0", color: "#FFFFFF" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handlePopularRoute(route.from, route.to)}
            className="px-4 py-2 rounded-pill bg-white/80 backdrop-blur-sm border border-peacock-light text-peacock font-poppins text-xs font-medium shadow-sm transition-all duration-200"
          >
            {route.label}
          </motion.button>
        ))}
      </motion.div>
    </section>
  );
}
