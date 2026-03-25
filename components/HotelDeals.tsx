"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { HotelDeal, Currency } from "@/lib/types";
import { exchangeRates, currencySymbols } from "@/lib/mock-data";
import { useStore } from "@/lib/store";
import { useTranslation } from "@/lib/translations";

function convertPrice(priceInr: number, currency: Currency): string {
  const rate = exchangeRates[currency] || 1;
  const converted = priceInr * rate;
  const symbol = currencySymbols[currency] || "₹";
  if (currency === "INR") return `${symbol}${converted.toLocaleString("en-IN")}`;
  return `${symbol}${Math.round(converted).toLocaleString()}`;
}

function HotelCard({ hotel, currency, t, delay }: { hotel: HotelDeal; currency: Currency; t: any; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: delay * 0.08 }}
      whileHover={{ y: -6, boxShadow: "0 16px 40px rgba(0,0,0,0.12)" }}
      className="glass-card rounded-[20px] overflow-hidden min-w-[280px] md:min-w-0 snap-center"
    >
      <div className="relative h-[180px] overflow-hidden">
        <img src={hotel.imageUrl} alt={hotel.name} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-0.5">
          {[...Array(hotel.stars)].map((_, j) => (
            <Star key={j} size={12} fill="#fbbf24" color="#fbbf24" />
          ))}
        </div>
      </div>

      <div className="p-4">
        <h4 className="font-nunito font-bold text-base text-text-dark mb-1.5 leading-tight">{hotel.name}</h4>
        <div className="flex items-center gap-1 mb-3">
          <MapPin size={11} className="text-peacock" />
          <span className="px-2 py-0.5 rounded-pill bg-peacock-light text-peacock font-poppins text-[10px] font-medium">{hotel.neighborhood}</span>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <span className="font-baloo font-bold text-xl text-peacock">{hotel.rating}</span>
          <div>
            <p className="font-poppins text-xs font-medium text-peacock">{hotel.ratingText}</p>
            <p className="font-poppins text-[10px] text-text-light">({hotel.reviewCount.toLocaleString("en-IN")} {t.reviews})</p>
          </div>
        </div>
        <div className="flex items-baseline gap-2 mb-1">
          {hotel.originalPrice && (
            <span className="font-poppins text-sm text-text-light line-through">{convertPrice(hotel.originalPrice, currency)}</span>
          )}
          <span className="font-baloo font-bold text-xl text-text-dark">{convertPrice(hotel.pricePerNight, currency)}</span>
          <span className="font-poppins text-xs text-text-mid">{t.perNight}</span>
        </div>
        <p className="font-poppins text-[10px] text-text-light mb-3">via {hotel.source}</p>
        <motion.a
          whileTap={{ scale: 0.97 }}
          href={hotel.affiliateUrl}
          className="block w-full py-2.5 rounded-pill bg-gradient-to-r from-peacock to-peacock-dark text-white text-center font-nunito font-bold text-sm hover:brightness-110 transition-all duration-200 shadow-md"
        >
          {t.viewDeal}
        </motion.a>
      </div>
    </motion.div>
  );
}

export default function HotelDeals({ hotels, city }: { hotels: HotelDeal[]; city: string }) {
  const { currency, language } = useStore();
  const t = useTranslation(language);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const checkScrollButtons = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    // Calculate active dot
    const cardWidth = 296; // min-w-[280px] + gap
    const idx = Math.round(scrollLeft / cardWidth);
    setActiveIndex(Math.min(idx, hotels.length - 1));
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScrollButtons);
    checkScrollButtons();
    return () => el.removeEventListener("scroll", checkScrollButtons);
  }, [hotels]);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 300;
    scrollRef.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section id="hotels" className="py-14 md:py-16 px-4" style={{ background: "#F0FDFB" }}>
      <div className="max-w-[960px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="font-nunito font-extrabold text-2xl md:text-[32px] text-text-dark mb-2">
            {t.hotelsIn.replace("{city}", city)}
          </h2>
          <p className="font-poppins text-sm text-text-mid">{t.bestDeals}</p>
        </motion.div>

        {/* Mobile: horizontal carousel with snap scroll */}
        <div className="md:hidden relative">
          {/* Scroll arrows */}
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md shadow-card flex items-center justify-center text-peacock"
            >
              <ChevronLeft size={18} />
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md shadow-card flex items-center justify-center text-peacock"
            >
              <ChevronRight size={18} />
            </button>
          )}

          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-none"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {hotels.map((hotel, i) => (
              <div key={hotel.id} className="flex-shrink-0 w-[280px]">
                <HotelCard hotel={hotel} currency={currency} t={t} delay={i} />
              </div>
            ))}
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2 mt-3">
            {hotels.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  activeIndex === i ? "bg-peacock w-5" : "bg-peacock-light"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop: normal grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {hotels.map((hotel, i) => (
            <HotelCard key={hotel.id} hotel={hotel} currency={currency} t={t} delay={i} />
          ))}
        </div>

        <p className="text-center font-poppins text-xs text-text-light italic mt-8 max-w-lg mx-auto">{t.affiliateNote}</p>
      </div>
    </section>
  );
}
