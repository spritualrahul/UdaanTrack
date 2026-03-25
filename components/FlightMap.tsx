"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FlightData } from "@/lib/types";

export default function FlightMap({ flight }: { flight: FlightData }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    if (!mapRef.current || mapReady) return;

    // Dynamic import for SSR safety
    import("leaflet").then((L) => {

      if (!mapRef.current) return;

      // Clean up any existing map
      const container = mapRef.current;
      if ((container as any)._leaflet_id) {
        (container as any)._leaflet_id = null;
        container.innerHTML = "";
      }

      const map = L.map(container, {
        zoomControl: false,
        attributionControl: true,
      }).setView([22, 78], 4);

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 18,
      }).addTo(map);

      // Custom zoom control position
      L.control.zoom({ position: "topright" }).addTo(map);

      // Aircraft marker with pulsing effect
      const aircraftIcon = L.divIcon({
        className: "custom-aircraft-marker",
        html: `
          <div style="position:relative;display:flex;flex-direction:column;align-items:center">
            <div style="width:36px;height:36px;border-radius:50%;background:white;border:3px solid #0EA5A0;display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 4px 12px rgba(14,165,160,0.3);position:relative;z-index:2">
              ✈️
            </div>
            <div style="position:absolute;top:0;left:50%;transform:translateX(-50%);width:36px;height:36px;border-radius:50%;border:2px solid #0EA5A0;animation:pulse-ring 2s ease-out infinite;z-index:1"></div>
            <span style="margin-top:4px;font-family:'Baloo 2';font-weight:700;font-size:11px;color:#2D3142;background:white;padding:1px 6px;border-radius:8px;box-shadow:0 2px 6px rgba(0,0,0,0.1)">${flight.flightNumber}</span>
          </div>
        `,
        iconSize: [60, 60],
        iconAnchor: [30, 18],
      });

      // Departure marker
      const depIcon = L.divIcon({
        className: "custom-dep-marker",
        html: `
          <div style="display:flex;flex-direction:column;align-items:center">
            <div style="width:20px;height:20px;border-radius:50%;background:#FF8C00;border:2px solid white;box-shadow:0 2px 8px rgba(255,140,0,0.3)"></div>
            <span style="margin-top:3px;font-family:'Baloo 2';font-weight:700;font-size:10px;color:#2D3142;background:white;padding:0 4px;border-radius:6px;box-shadow:0 1px 4px rgba(0,0,0,0.1)">${flight.departure.airport.iata}</span>
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 10],
      });

      // Arrival marker
      const arrIcon = L.divIcon({
        className: "custom-arr-marker",
        html: `
          <div style="display:flex;flex-direction:column;align-items:center">
            <div style="width:20px;height:20px;border-radius:50%;background:#FF6B9D;border:2px solid white;box-shadow:0 2px 8px rgba(255,107,157,0.3)"></div>
            <span style="margin-top:3px;font-family:'Baloo 2';font-weight:700;font-size:10px;color:#2D3142;background:white;padding:0 4px;border-radius:6px;box-shadow:0 1px 4px rgba(0,0,0,0.1)">${flight.arrival.airport.iata}</span>
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 10],
      });

      const depLatLng = L.latLng(flight.departure.airport.lat, flight.departure.airport.lon);
      const arrLatLng = L.latLng(flight.arrival.airport.lat, flight.arrival.airport.lon);
      const curLatLng = L.latLng(flight.position.lat, flight.position.lon);

      L.marker(depLatLng, { icon: depIcon }).addTo(map);
      L.marker(arrLatLng, { icon: arrIcon }).addTo(map);
      L.marker(curLatLng, { icon: aircraftIcon }).addTo(map);

      // Flight path lines
      // Flown (solid)
      L.polyline([depLatLng, curLatLng], {
        color: "#0EA5A0",
        weight: 3,
        opacity: 0.8,
      }).addTo(map);

      // Remaining (dashed)
      L.polyline([curLatLng, arrLatLng], {
        color: "#0EA5A0",
        weight: 2,
        opacity: 0.5,
        dashArray: "10 6",
      }).addTo(map);

      // Add pulse animation CSS
      const style = document.createElement("style");
      style.textContent = `
        @keyframes pulse-ring {
          0% { transform: translateX(-50%) scale(1); opacity: 0.6; }
          100% { transform: translateX(-50%) scale(2.2); opacity: 0; }
        }
      `;
      document.head.appendChild(style);

      // Fly to aircraft position
      setTimeout(() => {
        map.flyTo(curLatLng, 6, { duration: 1.5 });
      }, 500);

      setMapReady(true);

      return () => {
        map.remove();
        style.remove();
      };
    });
  }, [flight, mapReady]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <h3 className="font-nunito font-bold text-xl md:text-2xl text-peacock mb-3">
        📍 Current Location
      </h3>
      <div className="rounded-card overflow-hidden border-2 border-peacock-light shadow-card">
        <div
          ref={mapRef}
          className="w-full h-[260px] md:h-[380px]"
          style={{ zIndex: 1 }}
        />
      </div>
    </motion.div>
  );
}
