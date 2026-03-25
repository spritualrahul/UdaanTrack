"use client";

import { motion } from "framer-motion";
import { FlightData } from "@/lib/types";
import { useStore } from "@/lib/store";
import { useTranslation } from "@/lib/translations";

const statusKeys: Record<string, string> = {
  ON_TIME: "onTime", DELAYED: "delayed", EN_ROUTE: "enRoute",
  LANDED: "landed", CANCELLED: "cancelled", SCHEDULED: "scheduled",
};

const statusConfig: Record<string, { bg: string; text: string; dot: string }> = {
  ON_TIME: { bg: "bg-leaf/15", text: "text-green-700", dot: "bg-leaf" },
  DELAYED: { bg: "bg-saffron-light", text: "text-amber-700", dot: "bg-amber" },
  EN_ROUTE: { bg: "bg-peacock-light", text: "text-peacock", dot: "bg-peacock" },
  LANDED: { bg: "bg-indigo-100", text: "text-indigo-700", dot: "bg-indigo-500" },
  CANCELLED: { bg: "bg-red-50", text: "text-red-soft", dot: "bg-red-soft" },
  SCHEDULED: { bg: "bg-sky-100", text: "text-sky-700", dot: "bg-sky-blue" },
};

const borderColors: Record<string, string> = {
  ON_TIME: "border-l-leaf", DELAYED: "border-l-amber", EN_ROUTE: "border-l-peacock",
  LANDED: "border-l-indigo-500", CANCELLED: "border-l-red-soft", SCHEDULED: "border-l-sky-blue",
};

export default function FlightResultCard({ flight }: { flight: FlightData }) {
  const { language } = useStore();
  const t = useTranslation(language);
  const s = statusConfig[flight.status];
  const statusLabel = (t as any)[statusKeys[flight.status]] || flight.status;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -2 }}
      className={`glass-card rounded-card border-l-[6px] ${borderColors[flight.status]} p-5 md:p-7`}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-nunito font-bold text-lg shadow-md"
            style={{ backgroundColor: flight.airline.color }}
          >
            {flight.airline.code}
          </motion.div>
          <div>
            <p className="font-poppins text-xs text-text-mid">{flight.airline.name}</p>
            <h3 className="font-baloo font-extrabold text-2xl md:text-3xl text-text-dark leading-tight">
              {flight.airline.name} {flight.flightNumber}
            </h3>
            <p className="font-poppins text-xs text-text-mid mt-0.5">{flight.aircraft.model}</p>
          </div>
        </div>

        <div className="text-right">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className={`status-pill ${s.bg} ${s.text} inline-flex`}>
              <span className={`w-2 h-2 rounded-full ${s.dot} ${flight.status === "EN_ROUTE" ? "animate-pulse" : ""}`} />
              <span className="font-semibold">{statusLabel}</span>
              {flight.status === "DELAYED" && flight.departure.delayMinutes > 0 && (
                <span className="ml-1">+{flight.departure.delayMinutes} MIN</span>
              )}
            </div>
          </motion.div>
          {flight.statusReason && (
            <p className="font-poppins text-[11px] text-text-mid italic mt-1.5">
              {t.dueTo}: {flight.statusReason}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
