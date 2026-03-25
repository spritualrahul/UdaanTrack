"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { FlightData } from "@/lib/types";

// Small cloud SVG component
function MiniCloud({ x, y, size, delay }: { x: number; y: number; size: number; delay: number }) {
  return (
    <g opacity="0.25">
      <animateTransform
        attributeName="transform"
        type="translate"
        values={`0,0; ${size * 2},${-size}; ${size * 4},0`}
        dur={`${20 + delay * 5}s`}
        repeatCount="indefinite"
      />
      <ellipse cx={x} cy={y} rx={size} ry={size * 0.5} fill="white" />
      <ellipse cx={x - size * 0.5} cy={y + size * 0.2} rx={size * 0.7} ry={size * 0.35} fill="white" />
      <ellipse cx={x + size * 0.5} cy={y + size * 0.15} rx={size * 0.6} ry={size * 0.3} fill="white" />
    </g>
  );
}

// Telemetry card
function TelemetryCard({
  icon,
  value,
  unit,
  color,
  delay,
}: {
  icon: string;
  value: string;
  unit: string;
  color: string;
  delay: number;
}) {
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    const numVal = parseInt(value.replace(/,/g, ""));
    if (isNaN(numVal)) {
      setDisplayValue(value);
      return;
    }
    const duration = 1200;
    const steps = 30;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(numVal * eased);
      setDisplayValue(current.toLocaleString("en-IN"));
      if (currentStep >= steps) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 + delay * 0.1, duration: 0.4 }}
      className="bg-white rounded-cute border border-peacock-light/30 p-3 md:p-4 shadow-card text-center"
    >
      <div className="text-lg mb-1">{icon}</div>
      <div className="font-baloo font-bold text-xl md:text-2xl text-text-dark leading-tight">
        {displayValue}
      </div>
      <div className="font-poppins text-[11px] text-text-mid">{unit}</div>
    </motion.div>
  );
}

export default function SemiArcTracker({ flight }: { flight: FlightData }) {
  const pathRef = useRef<SVGPathElement>(null);
  const [planePos, setPlanePos] = useState({ x: 60, y: 220, angle: 0 });
  const progress = useMotionValue(0);
  const strokeDashoffset = useMotionValue(1);

  // Animate plane along path
  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl) return;

    const totalLength = pathEl.getTotalLength();

    const unsubscribe = progress.on("change", (val) => {
      const pct = val / 100;
      const point = pathEl.getPointAtLength(totalLength * pct);

      // Calculate tangent angle
      const epsilon = 1;
      const p1 = pathEl.getPointAtLength(Math.max(0, totalLength * pct - epsilon));
      const p2 = pathEl.getPointAtLength(Math.min(totalLength, totalLength * pct + epsilon));
      const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x) * (180 / Math.PI);

      setPlanePos({ x: point.x, y: point.y, angle });
      strokeDashoffset.set(1 - pct);
    });

    // Animate from 0 to target
    animate(progress, flight.progress, {
      duration: 2,
      ease: "easeOut",
    });

    return () => unsubscribe();
  }, [flight.progress, progress, strokeDashoffset]);

  const dashOffset = useTransform(strokeDashoffset, [0, 1], [0, 1]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white rounded-card shadow-card p-5 md:p-8"
    >
      <h3 className="font-nunito font-bold text-xl md:text-2xl text-peacock mb-4">
        ✈️ Live Flight Path
      </h3>

      {/* SVG Arc */}
      <div className="w-full">
        <svg viewBox="0 0 500 280" className="w-full h-auto max-h-[320px]" preserveAspectRatio="xMidYMid meet">
          {/* Decorative clouds */}
          <MiniCloud x={80} y={80} size={16} delay={0} />
          <MiniCloud x={380} y={60} size={12} delay={2} />
          <MiniCloud x={250} y={30} size={14} delay={4} />

          {/* Background arc (light blue) */}
          <path
            d="M 60,220 C 60,60 440,60 440,220"
            fill="none"
            stroke="#E8F5FE"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* The path reference for position calculations */}
          <path
            ref={pathRef}
            d="M 60,220 C 60,60 440,60 440,220"
            fill="none"
            stroke="transparent"
            strokeWidth="0"
          />

          {/* Dashed remaining portion */}
          <path
            d="M 60,220 C 60,60 440,60 440,220"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="4"
            strokeDasharray="8 6"
            strokeLinecap="round"
          />

          {/* Flown portion (animated) */}
          <motion.path
            d="M 60,220 C 60,60 440,60 440,220"
            fill="none"
            stroke="#0EA5A0"
            strokeWidth="6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: flight.progress / 100 }}
            transition={{ duration: 2, ease: "easeOut" }}
            style={{ opacity: 0.8 }}
          />

          {/* Departure marker */}
          <circle cx="60" cy="220" r="10" fill="#FF8C00" stroke="white" strokeWidth="3" />
          <text x="60" y="246" textAnchor="middle" className="font-baloo" fontSize="14" fontWeight="700" fill="#2D3142">
            {flight.departure.airport.iata}
          </text>
          <text x="60" y="261" textAnchor="middle" fontSize="10" fill="#6B7280" fontFamily="Poppins">
            {flight.departure.airport.city}
          </text>
          <text x="60" y="274" textAnchor="middle" fontSize="10" fill="#9CA3AF" fontFamily="Space Mono">
            {flight.departure.actualTime || flight.departure.scheduledTime}
          </text>

          {/* Arrival marker */}
          <circle cx="440" cy="220" r="10" fill="#FF6B9D" stroke="white" strokeWidth="3" />
          <text x="440" y="246" textAnchor="middle" className="font-baloo" fontSize="14" fontWeight="700" fill="#2D3142">
            {flight.arrival.airport.iata}
          </text>
          <text x="440" y="261" textAnchor="middle" fontSize="10" fill="#6B7280" fontFamily="Poppins">
            {flight.arrival.airport.city}
          </text>
          <text x="440" y="274" textAnchor="middle" fontSize="10" fill="#9CA3AF" fontFamily="Space Mono">
            {flight.arrival.estimatedTime}
          </text>

          {/* Cute Airplane */}
          <motion.g
            animate={{ y: [0, -3, 0, 3, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{
              filter: "drop-shadow(0 0 8px rgba(14,165,160,0.5))",
            }}
          >
            <g transform={`translate(${planePos.x}, ${planePos.y}) rotate(${planePos.angle})`}>
              {/* Body */}
              <rect x="-18" y="-6" width="36" height="12" rx="6" fill="#0EA5A0" />
              {/* Cockpit */}
              <path d="M18,-4 Q26,0 18,4" fill="#0B8A86" />
              {/* Wings */}
              <path d="M-5,-6 L-8,-16 L8,-16 L5,-6" fill="white" stroke="#0EA5A0" strokeWidth="1" />
              <path d="M-5,6 L-8,16 L8,16 L5,6" fill="white" stroke="#0EA5A0" strokeWidth="1" />
              {/* Tail */}
              <path d="M-18,-6 L-24,-12 L-18,-4" fill="#0EA5A0" />
              {/* Windows */}
              <ellipse cx="-4" cy="0" rx="2" ry="1.5" fill="white" opacity="0.8" />
              <ellipse cx="2" cy="0" rx="2" ry="1.5" fill="white" opacity="0.8" />
              <ellipse cx="8" cy="0" rx="2" ry="1.5" fill="white" opacity="0.8" />
            </g>
          </motion.g>
        </svg>
      </div>

      {/* Progress info */}
      <div className="text-center mt-4 mb-5">
        <p className="font-baloo font-bold text-xl md:text-2xl text-text-dark">
          {flight.remaining} remaining
        </p>
        <p className="font-poppins text-sm text-text-mid">
          Flight is {flight.progress}% complete
        </p>
      </div>

      {/* Progress bar */}
      <div className="relative h-2.5 bg-peacock-light rounded-pill overflow-hidden mb-6">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: `${flight.progress}%` }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="h-full rounded-pill"
          style={{ background: "linear-gradient(90deg, #FF8C00, #0EA5A0)" }}
        />
        <motion.span
          initial={{ left: "0%" }}
          animate={{ left: `${flight.progress}%` }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute top-1/2 -translate-y-1/2 -ml-2 text-sm"
        >
          ✈️
        </motion.span>
      </div>

      {/* Telemetry cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <TelemetryCard
          icon="📡"
          value={flight.position.altitude.toLocaleString("en-IN")}
          unit="feet"
          color="peacock"
          delay={0}
        />
        <TelemetryCard
          icon="💨"
          value={flight.position.speed.toString()}
          unit="knots"
          color="rose"
          delay={1}
        />
        <TelemetryCard
          icon="🧭"
          value={`${flight.position.heading}°`}
          unit="heading"
          color="saffron"
          delay={2}
        />
        <TelemetryCard
          icon="⏰"
          value={flight.arrival.estimatedTime}
          unit="arrival"
          color="peacock"
          delay={3}
        />
      </div>
    </motion.div>
  );
}
