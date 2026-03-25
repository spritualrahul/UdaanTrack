"use client";

import { motion } from "framer-motion";
import { FlightData } from "@/lib/types";
import { useStore } from "@/lib/store";
import { useTranslation } from "@/lib/translations";
import { Plane, Calendar, Ruler, Tag, Building2, Clock } from "lucide-react";

export default function FlightDetails({ flight }: { flight: FlightData }) {
  const { language } = useStore();
  const t = useTranslation(language);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass-card rounded-card p-5 md:p-7"
    >
      <h3 className="font-nunito font-bold text-xl md:text-2xl text-peacock mb-5">
        {t.flightDetails}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Departure */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-3"
        >
          <h4 className="font-poppins font-semibold text-sm text-text-mid uppercase tracking-wider">
            {t.departure}
          </h4>
          <p className="font-nunito font-bold text-base text-text-dark">
            {flight.departure.airport.name}
          </p>
          <div className="flex items-center gap-3">
            <span className="font-baloo font-bold text-2xl text-peacock">
              {flight.departure.airport.iata}
            </span>
            <span className="px-3 py-1 rounded-pill bg-peacock-light text-peacock font-poppins text-xs font-medium">
              {flight.departure.terminal}
            </span>
          </div>
          <p className="font-poppins text-sm text-text-dark">{flight.departure.gate}</p>
          <div className="space-y-1">
            <p className="font-poppins text-sm text-text-mid">
              {t.scheduledLabel}: <span className="font-spacemono text-text-dark">{flight.departure.scheduledTime} IST</span>
            </p>
            {flight.departure.actualTime && flight.departure.actualTime !== "—" && (
              <p className="font-poppins text-sm">
                {t.actualLabel}:{" "}
                <span className={`font-spacemono ${flight.departure.delayMinutes > 0 ? "text-amber" : "text-leaf"}`}>
                  {flight.departure.actualTime} IST
                  {flight.departure.delayMinutes > 0 && ` +${flight.departure.delayMinutes} min`}
                </span>
              </p>
            )}
          </div>
        </motion.div>

        {/* Arrival */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-3"
        >
          <h4 className="font-poppins font-semibold text-sm text-text-mid uppercase tracking-wider">
            {t.arrivalLabel}
          </h4>
          <p className="font-nunito font-bold text-base text-text-dark">
            {flight.arrival.airport.name}
          </p>
          <div className="flex items-center gap-3">
            <span className="font-baloo font-bold text-2xl text-rose">
              {flight.arrival.airport.iata}
            </span>
            <span className="px-3 py-1 rounded-pill bg-rose-light text-rose font-poppins text-xs font-medium">
              {flight.arrival.terminal}
            </span>
          </div>
          <p className="font-poppins text-sm text-text-dark">{flight.arrival.gate}</p>
          <div className="space-y-1">
            <p className="font-poppins text-sm text-text-mid">
              {t.estimatedLabel}: <span className="font-spacemono text-text-dark">{flight.arrival.estimatedTime} IST</span>
            </p>
            {flight.status === "EN_ROUTE" && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                className="inline-block px-3 py-1.5 rounded-pill bg-saffron-light text-saffron font-poppins text-xs font-semibold"
              >
                {t.arrivesIn} {flight.remaining} ✈️
              </motion.span>
            )}
          </div>
        </motion.div>
      </div>

      {/* Bottom info grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-5 border-t border-peacock-light/30">
        <InfoItem icon={<Plane size={16} />} label={t.aircraft} value={flight.aircraft.model} delay={0} />
        <InfoItem icon={<Clock size={16} />} label={t.duration} value={flight.duration} delay={1} />
        <InfoItem icon={<Ruler size={16} />} label={t.distance} value={flight.distance} delay={2} />
        <InfoItem icon={<Tag size={16} />} label={t.registration} value={flight.aircraft.registration} delay={3} />
        <InfoItem icon={<Calendar size={16} />} label={t.aircraftAge} value={flight.aircraft.age} delay={4} />
        <InfoItem icon={<Building2 size={16} />} label={t.airline} value={flight.airline.name} delay={5} />
      </div>
    </motion.div>
  );
}

function InfoItem({ icon, label, value, delay }: { icon: React.ReactNode; label: string; value: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 + delay * 0.06 }}
      className="flex items-start gap-2"
    >
      <div className="text-peacock mt-0.5 flex-shrink-0">{icon}</div>
      <div>
        <p className="font-poppins text-[11px] text-text-mid">{label}</p>
        <p className="font-poppins text-sm font-semibold text-text-dark">{value}</p>
      </div>
    </motion.div>
  );
}
