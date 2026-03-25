"use client";

import { motion } from "framer-motion";
import { ExternalLink, TrendingDown, Award } from "lucide-react";
import { PriceEntry, Currency } from "@/lib/types";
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

export default function PriceComparison({
  prices,
  flight,
}: {
  prices: PriceEntry[];
  flight: { from: string; to: string };
}) {
  const { currency, language } = useStore();
  const t = useTranslation(language);

  const sorted = [...prices].sort((a, b) => a.price - b.price);
  const best = sorted[0];
  const worst = sorted[sorted.length - 1];
  const saving = worst ? worst.price - best.price : 0;

  return (
    <section id="prices" className="py-14 md:py-16 px-4" style={{ background: "#FFFBF5" }}>
      <div className="max-w-[960px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="font-nunito font-extrabold text-2xl md:text-[32px] text-text-dark mb-2">
            {t.comparePrices}
          </h2>
          <p className="font-poppins text-sm text-text-mid">
            {flight.from} → {flight.to}
          </p>
        </motion.div>

        {/* Best deal banner */}
        {best && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="gradient-border p-5 md:p-6 mb-6"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <motion.div
                  initial={{ rotate: -20 }}
                  animate={{ rotate: 0 }}
                  transition={{ type: "spring" }}
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-peacock to-peacock-dark flex items-center justify-center shadow-md"
                >
                  <Award size={22} className="text-white" />
                </motion.div>
                <div>
                  <h3 className="font-nunito font-bold text-lg text-peacock">{t.bestDealFound}</h3>
                  <p className="font-poppins text-sm text-text-dark">
                    <span className="font-bold">{best.site}</span> —{" "}
                    <span className="font-baloo font-bold text-xl text-peacock">{convertPrice(best.price, currency)}</span>
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-poppins text-xs text-text-mid">
                  {t.youSave.replace("{amount}", convertPrice(saving, currency))}
                </p>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  href={best.affiliateUrl}
                  className="inline-flex items-center gap-2 mt-2 px-5 py-2 rounded-pill saffron-gradient text-white font-nunito font-bold text-sm shadow-md"
                >
                  {t.bookNow} <ExternalLink size={14} />
                </motion.a>
              </div>
            </div>
          </motion.div>
        )}

        {/* Price table */}
        <div className="glass-card rounded-card overflow-hidden">
          <div className="hidden md:grid grid-cols-4 gap-4 p-4 text-xs font-poppins font-semibold text-text-mid uppercase tracking-wider border-b border-peacock-light/30">
            <span>{t.bookingSite}</span>
            <span className="text-center">{t.price}</span>
            <span className="text-center">{t.savings}</span>
            <span className="text-right">{t.action}</span>
          </div>
          {sorted.map((p, i) => {
            const saved = worst ? worst.price - p.price : 0;
            const isBest = i === 0;
            return (
              <motion.div
                key={p.site}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className={`grid grid-cols-2 md:grid-cols-4 gap-4 items-center p-4 transition-colors duration-200 hover:bg-peacock-light/20 ${
                  i < sorted.length - 1 ? "border-b border-peacock-light/20" : ""
                } ${isBest ? "bg-peacock-light/10" : ""}`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-br from-peacock-light to-white flex items-center justify-center text-lg">
                    {p.logo}
                  </span>
                  <div>
                    <p className="font-poppins text-sm font-semibold text-text-dark">{p.site}</p>
                    {p.category === "international" && (
                      <span className="text-[10px] font-poppins text-text-light">{t.international}</span>
                    )}
                  </div>
                  {isBest && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", delay: 0.3 }}
                      className="px-2 py-0.5 rounded-pill bg-leaf/15 text-leaf text-[10px] font-poppins font-bold"
                    >BEST</motion.span>
                  )}
                </div>
                <div className="text-right md:text-center">
                  <span className="font-baloo font-bold text-lg text-text-dark">
                    {convertPrice(p.price, currency)}
                  </span>
                </div>
                <div className="hidden md:block text-center">
                  {saved > 0 ? (
                    <span className="inline-flex items-center gap-1 text-leaf font-poppins text-xs font-semibold">
                      <TrendingDown size={14} /> {convertPrice(saved, currency)}
                    </span>
                  ) : (
                    <span className="font-poppins text-xs text-text-light">—</span>
                  )}
                </div>
                <div className="text-right">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    href={p.affiliateUrl}
                    className="inline-flex items-center gap-1 px-4 py-1.5 rounded-pill border-2 border-peacock text-peacock font-poppins text-xs font-semibold hover:bg-peacock hover:text-white transition-all duration-200"
                  >
                    {t.book}
                  </motion.a>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="text-center font-poppins text-xs text-text-light italic mt-5">
          {t.lastUpdated}
        </p>
      </div>
    </section>
  );
}
