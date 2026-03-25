"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { useStore } from "@/lib/store";
import { useTranslation } from "@/lib/translations";
import { Currency, Language } from "@/lib/types";

const currencies: { value: Currency; label: string }[] = [
  { value: "INR", label: "₹ INR" },
  { value: "USD", label: "$ USD" },
  { value: "EUR", label: "€ EUR" },
  { value: "GBP", label: "£ GBP" },
  { value: "AED", label: "د.إ AED" },
  { value: "SGD", label: "S$ SGD" },
];

export default function Navbar() {
  const { language, currency, setLanguage, setCurrency } = useStore();
  const t = useTranslation(language);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("udaantrack-lang") : null;
    if (saved === "hi" || saved === "en") setLanguage(saved as Language);
    const savedCur = typeof window !== "undefined" ? localStorage.getItem("udaantrack-currency") : null;
    if (savedCur) setCurrency(savedCur as Currency);
  }, [setLanguage, setCurrency]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-soft"
          : "bg-white/60 backdrop-blur-md"
      }`}
      style={{ borderBottom: "1px solid rgba(14,165,160,0.08)" }}
    >
      <div className="max-w-6xl mx-auto h-full px-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-peacock to-peacock-dark flex items-center justify-center shadow-md">
            <span className="text-lg">✈️</span>
          </div>
          <div className="leading-tight">
            <span className="font-nunito font-bold text-xl text-peacock">UdaanTrack</span>
            <div className="text-[10px] text-peacock/60 font-poppins -mt-0.5">
              उड़ान को ट्रैक करें
            </div>
          </div>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-5">
          <button onClick={() => scrollTo("hero")} className="font-poppins text-sm text-text-mid hover:text-peacock transition-colors duration-200">{t.track}</button>
          <button onClick={() => scrollTo("prices")} className="font-poppins text-sm text-text-mid hover:text-peacock transition-colors duration-200">{t.prices}</button>
          <button onClick={() => scrollTo("hotels")} className="font-poppins text-sm text-text-mid hover:text-peacock transition-colors duration-200">{t.hotels}</button>

          {/* Language toggle */}
          <div className="flex rounded-pill overflow-hidden border border-peacock-light">
            <button
              onClick={() => setLanguage("en")}
              className={`px-3 py-1 text-xs font-poppins font-medium transition-all duration-200 ${
                language === "en" ? "bg-peacock text-white" : "text-text-mid hover:bg-peacock-light"
              }`}
            >EN</button>
            <button
              onClick={() => setLanguage("hi")}
              className={`px-3 py-1 text-xs font-poppins font-medium transition-all duration-200 ${
                language === "hi" ? "bg-peacock text-white" : "text-text-mid hover:bg-peacock-light"
              }`}
            >हिंदी</button>
          </div>

          {/* Currency */}
          <div className="relative">
            <button
              onClick={() => setCurrencyOpen(!currencyOpen)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-pill border border-peacock-light text-xs font-poppins font-medium text-text-dark hover:bg-peacock-light transition-all duration-200"
            >
              {currencies.find((c) => c.value === currency)?.label}
              <ChevronDown size={12} />
            </button>
            <AnimatePresence>
              {currencyOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -5, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -5, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-32 bg-white/95 backdrop-blur-xl rounded-card shadow-soft border border-peacock-light/30 overflow-hidden z-50"
                >
                  {currencies.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => { setCurrency(c.value); setCurrencyOpen(false); }}
                      className={`w-full px-4 py-2 text-left text-xs font-poppins hover:bg-peacock-light transition-colors duration-150 ${
                        currency === c.value ? "bg-peacock-light font-semibold text-peacock" : "text-text-dark"
                      }`}
                    >{c.label}</button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-peacock">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-xl shadow-card rounded-b-card overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-3">
              <button onClick={() => scrollTo("hero")} className="font-poppins text-sm text-text-dark py-2 hover:text-peacock">{t.track}</button>
              <button onClick={() => scrollTo("prices")} className="font-poppins text-sm text-text-dark py-2 hover:text-peacock">{t.prices}</button>
              <button onClick={() => scrollTo("hotels")} className="font-poppins text-sm text-text-dark py-2 hover:text-peacock">{t.hotels}</button>
              <div className="flex items-center gap-3 pt-2 border-t border-peacock-light">
                <div className="flex rounded-pill overflow-hidden border border-peacock-light">
                  <button
                    onClick={() => setLanguage("en")}
                    className={`px-3 py-1 text-xs font-poppins ${language === "en" ? "bg-peacock text-white" : "text-text-mid"}`}
                  >EN</button>
                  <button
                    onClick={() => setLanguage("hi")}
                    className={`px-3 py-1 text-xs font-poppins ${language === "hi" ? "bg-peacock text-white" : "text-text-mid"}`}
                  >हिंदी</button>
                </div>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as Currency)}
                  className="px-3 py-1.5 rounded-pill border border-peacock-light text-xs font-poppins bg-white"
                >
                  {currencies.map((c) => (<option key={c.value} value={c.value}>{c.label}</option>))}
                </select>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
