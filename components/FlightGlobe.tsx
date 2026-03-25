"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FlightData } from "@/lib/types";
import { useStore } from "@/lib/store";
import { useTranslation } from "@/lib/translations";

// Count-up telemetry card
function TelemetryCard({
  icon,
  value,
  unit,
  delay,
}: {
  icon: string;
  value: string;
  unit: string;
  delay: number;
}) {
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    const numVal = parseInt(value.replace(/[^0-9]/g, ""));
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
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.8 + delay * 0.12, duration: 0.5, type: "spring" }}
      whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(14,165,160,0.15)" }}
      className="glass-card rounded-[20px] p-4 md:p-5 text-center cursor-default"
    >
      <div className="text-2xl mb-2">{icon}</div>
      <div className="font-baloo font-bold text-2xl md:text-3xl text-text-dark leading-tight">
        {displayValue}
      </div>
      <div className="font-poppins text-[11px] text-text-mid mt-1">{unit}</div>
    </motion.div>
  );
}

// Interpolate for plane position
function interpolate(
  lat1: number, lon1: number,
  lat2: number, lon2: number,
  t: number
): [number, number] {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const toDeg = (r: number) => (r * 180) / Math.PI;
  const φ1 = toRad(lat1), λ1 = toRad(lon1);
  const φ2 = toRad(lat2), λ2 = toRad(lon2);
  const d = 2 * Math.asin(
    Math.sqrt(
      Math.pow(Math.sin((φ2 - φ1) / 2), 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.pow(Math.sin((λ2 - λ1) / 2), 2)
    )
  );
  if (d === 0) return [lat1, lon1];
  const A = Math.sin((1 - t) * d) / Math.sin(d);
  const B = Math.sin(t * d) / Math.sin(d);
  const x = A * Math.cos(φ1) * Math.cos(λ1) + B * Math.cos(φ2) * Math.cos(λ2);
  const y = A * Math.cos(φ1) * Math.sin(λ1) + B * Math.cos(φ2) * Math.sin(λ2);
  const z = A * Math.sin(φ1) + B * Math.sin(φ2);
  return [toDeg(Math.atan2(z, Math.sqrt(x * x + y * y))), toDeg(Math.atan2(y, x))];
}

// Generate arc points for curved path
function generateArcPoints(
  lat1: number, lon1: number,
  lat2: number, lon2: number,
  numPoints: number = 50
): [number, number][] {
  const points: [number, number][] = [];
  for (let i = 0; i <= numPoints; i++) {
    const t = i / numPoints;
    points.push(interpolate(lat1, lon1, lat2, lon2, t));
  }
  return points;
}

export default function FlightTracker({ flight }: { flight: FlightData }) {
  const { language } = useStore();
  const t = useTranslation(language);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    import("leaflet").then((L) => {
      if (!mapRef.current) return;

      // Calculate bounds
      const depLat = flight.departure.airport.lat;
      const depLon = flight.departure.airport.lon;
      const arrLat = flight.arrival.airport.lat;
      const arrLon = flight.arrival.airport.lon;

      const map = L.map(mapRef.current, {
        center: [(depLat + arrLat) / 2, (depLon + arrLon) / 2],
        zoom: 5,
        zoomControl: true,
        scrollWheelZoom: true,
        attributionControl: false,
      });

      mapInstanceRef.current = map;

      // Dark theme tiles (Stadia Alidade Smooth Dark)
      const stadiaKey = process.env.NEXT_PUBLIC_STADIA_API_KEY || "";
      const tileUrl = stadiaKey
        ? `https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png?api_key=${stadiaKey}`
        : "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";

      L.tileLayer(tileUrl, {
        maxZoom: 18,
        attribution: "",
      }).addTo(map);

      // Generate curved arc path
      const arcPoints = generateArcPoints(depLat, depLon, arrLat, arrLon, 60);

      // Flight path — full route (dashed, dim)
      const fullPath = L.polyline(arcPoints, {
        color: "#0EA5A0",
        weight: 2,
        opacity: 0.3,
        dashArray: "8, 12",
        lineCap: "round",
      }).addTo(map);

      // Completed portion (solid, bright teal-to-saffron gradient effect)
      const completedIndex = Math.round((flight.progress / 100) * arcPoints.length);
      const completedPoints = arcPoints.slice(0, completedIndex + 1);
      const remainingPoints = arcPoints.slice(completedIndex);

      // Completed path — solid bright
      L.polyline(completedPoints, {
        color: "#0EA5A0",
        weight: 3.5,
        opacity: 0.9,
        lineCap: "round",
      }).addTo(map);

      // Remaining path — dashed dim
      L.polyline(remainingPoints, {
        color: "#FF8C00",
        weight: 2.5,
        opacity: 0.4,
        dashArray: "6, 10",
        lineCap: "round",
      }).addTo(map);

      // Animated glow on completed path
      L.polyline(completedPoints, {
        color: "#0EA5A0",
        weight: 8,
        opacity: 0.12,
        lineCap: "round",
      }).addTo(map);

      // Departure marker
      const depIcon = L.divIcon({
        html: `
          <div style="text-align:center">
            <div style="width:20px;height:20px;border-radius:50%;background:#FF8C00;border:3px solid #fff;box-shadow:0 0 15px rgba(255,140,0,0.6);margin:0 auto"></div>
            <div style="font-family:'Baloo 2',sans-serif;font-weight:700;font-size:13px;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,0.8);margin-top:4px">${flight.departure.airport.iata}</div>
            <div style="font-family:'Poppins',sans-serif;font-size:9px;color:rgba(255,255,255,0.7)">${flight.departure.airport.city}</div>
          </div>
        `,
        className: "",
        iconSize: [60, 50],
        iconAnchor: [30, 10],
      });

      // Arrival marker
      const arrIcon = L.divIcon({
        html: `
          <div style="text-align:center">
            <div style="width:20px;height:20px;border-radius:50%;background:#FF6B9D;border:3px solid #fff;box-shadow:0 0 15px rgba(255,107,157,0.6);margin:0 auto"></div>
            <div style="font-family:'Baloo 2',sans-serif;font-weight:700;font-size:13px;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,0.8);margin-top:4px">${flight.arrival.airport.iata}</div>
            <div style="font-family:'Poppins',sans-serif;font-size:9px;color:rgba(255,255,255,0.7)">${flight.arrival.airport.city}</div>
          </div>
        `,
        className: "",
        iconSize: [60, 50],
        iconAnchor: [30, 10],
      });

      L.marker([depLat, depLon], { icon: depIcon }).addTo(map);
      L.marker([arrLat, arrLon], { icon: arrIcon }).addTo(map);

      // Plane marker at current position
      const planePos = interpolate(depLat, depLon, arrLat, arrLon, flight.progress / 100);

      // Calculate heading for rotation
      const nextPos = interpolate(depLat, depLon, arrLat, arrLon, Math.min(1, flight.progress / 100 + 0.02));
      const dLon = nextPos[1] - planePos[1];
      const y = Math.sin(dLon * Math.PI / 180) * Math.cos(nextPos[0] * Math.PI / 180);
      const x = Math.cos(planePos[0] * Math.PI / 180) * Math.sin(nextPos[0] * Math.PI / 180) -
                Math.sin(planePos[0] * Math.PI / 180) * Math.cos(nextPos[0] * Math.PI / 180) * Math.cos(dLon * Math.PI / 180);
      const bearing = ((Math.atan2(y, x) * 180 / Math.PI) + 360) % 360;

      const planeIcon = L.divIcon({
        html: `
          <div style="text-align:center;pointer-events:none">
            <div style="font-size:28px;filter:drop-shadow(0 0 12px rgba(14,165,160,0.8));transform:rotate(${bearing - 90}deg)">✈️</div>
            <div style="background:rgba(14,165,160,0.9);color:white;padding:2px 10px;border-radius:12px;font-family:'Baloo 2',sans-serif;font-size:11px;font-weight:700;margin-top:2px;white-space:nowrap;text-shadow:0 1px 3px rgba(0,0,0,0.3)">${flight.flightNumber}</div>
          </div>
        `,
        className: "",
        iconSize: [80, 50],
        iconAnchor: [40, 14],
      });

      L.marker(planePos, { icon: planeIcon }).addTo(map);

      // Pulse ring at plane position
      const pulseIcon = L.divIcon({
        html: `
          <div style="width:40px;height:40px;border-radius:50%;border:2px solid rgba(14,165,160,0.5);animation:pulse-ring 2s ease-out infinite;position:relative">
            <div style="position:absolute;inset:4px;border-radius:50%;border:1px solid rgba(14,165,160,0.3);animation:pulse-ring 2s ease-out 0.5s infinite"></div>
          </div>
          <style>@keyframes pulse-ring{0%{transform:scale(0.5);opacity:1}100%{transform:scale(2.5);opacity:0}}</style>
        `,
        className: "",
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      });
      L.marker(planePos, { icon: pulseIcon, interactive: false }).addTo(map);

      // Fit bounds with padding
      const bounds = L.latLngBounds([
        [depLat, depLon],
        [arrLat, arrLon],
      ]);
      map.flyToBounds(bounds.pad(0.4), { duration: 1.5, easeLinearity: 0.25 });

      // Add attribution
      L.control.attribution({ prefix: false, position: "bottomright" })
        .addAttribution("© Stadia Maps © OpenStreetMap")
        .addTo(map);
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [flight]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <h3 className="font-nunito font-bold text-xl md:text-2xl text-peacock mb-4">
        {t.liveFlightPath}
      </h3>

      {/* Map container */}
      <div className="relative rounded-card overflow-hidden shadow-soft" style={{ border: "2px solid rgba(14,165,160,0.2)" }}>
        <div
          ref={mapRef}
          className="w-full h-[280px] md:h-[420px]"
          style={{ background: "#1a1a2e" }}
        />
        {/* Top gradient overlay */}
        <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-[#1a1a2e]/80 to-transparent z-[400] pointer-events-none" />
        {/* Bottom gradient overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#1a1a2e]/80 to-transparent z-[400] pointer-events-none" />
      </div>

      {/* Progress info */}
      <div className="text-center mt-5 mb-4">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="font-baloo font-bold text-xl md:text-2xl text-text-dark"
        >
          {flight.remaining} {t.remaining}
        </motion.p>
        <p className="font-poppins text-sm text-text-mid">
          {t.flightComplete.replace("{progress}", String(flight.progress))}
        </p>
      </div>

      {/* Animated progress bar */}
      <div className="relative h-3 bg-peacock-light/50 rounded-pill overflow-hidden mb-6 backdrop-blur-sm">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: `${flight.progress}%` }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="h-full rounded-pill relative"
          style={{ background: "linear-gradient(90deg, #FF8C00 0%, #0EA5A0 60%, #FF6B9D 100%)" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
        </motion.div>
        <motion.span
          initial={{ left: "0%" }}
          animate={{ left: `${Math.min(flight.progress, 97)}%` }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute top-1/2 -translate-y-1/2 text-base"
        >
          ✈️
        </motion.span>
      </div>

      {/* Telemetry cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <TelemetryCard icon="📡" value={flight.position.altitude.toLocaleString("en-IN")} unit={t.feet} delay={0} />
        <TelemetryCard icon="💨" value={flight.position.speed.toString()} unit={t.knots} delay={1} />
        <TelemetryCard icon="🧭" value={`${flight.position.heading}°`} unit={t.heading} delay={2} />
        <TelemetryCard icon="⏰" value={flight.arrival.estimatedTime} unit={t.arrival} delay={3} />
      </div>
    </motion.div>
  );
}
