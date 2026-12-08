"use client";

import { useEffect, useRef, useState } from "react";
import type LType from "leaflet";
import "leaflet/dist/leaflet.css";
import { BAMAKO_ZONES } from "@/lib/delix-data";

interface LeafletBamakoMapProps {
  pickupId: string;
  dropoffId: string;
  serviceType: "moto" | "parcel" | "delivery";
  fallbackDistance: string;
  fallbackDuration: string;
  compact?: boolean;
}

export function LeafletBamakoMap({
  pickupId,
  dropoffId,
  serviceType,
  fallbackDistance,
  fallbackDuration,
  compact = false,
}: LeafletBamakoMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LType.Map | null>(null);
  const layerGroupRef = useRef<LType.LayerGroup | null>(null);

  const [routeMeta, setRouteMeta] = useState<{
    distance: string;
    duration: string;
    source: string;
  }>({
    distance: fallbackDistance,
    duration: fallbackDuration,
    source: "",
  });
  const [loading, setLoading] = useState(false);

  const pickup = BAMAKO_ZONES.find((z) => z.id === pickupId) ?? BAMAKO_ZONES[0];
  const dropoff = BAMAKO_ZONES.find((z) => z.id === dropoffId) ?? BAMAKO_ZONES[1];

  useEffect(() => {
    let cancelled = false;

    async function initAndDraw() {
      if (!containerRef.current) return;
      const L = (await import("leaflet")).default;
      if (cancelled) return;

      if (!mapRef.current) {
        const map = L.map(containerRef.current, {
          center: [12.625, -7.99],
          zoom: 12,
          zoomControl: !compact,
          attributionControl: false,
          scrollWheelZoom: false,
        });

        L.tileLayer(
          "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
          {
            maxZoom: 19,
          }
        ).addTo(map);

        mapRef.current = map;
        layerGroupRef.current = L.layerGroup().addTo(map);
      }

      const map = mapRef.current;
      const group = layerGroupRef.current;
      if (!map || !group) return;

      group.clearLayers();

      // Custom Royal Blue & Surgical Orange pins
      const pickupIcon = L.divIcon({
        className: "",
        html: `<div style="display:flex;align-items:center;gap:6px;transform:translate(-8px,-8px);">
          <span style="width:16px;height:16px;flex-shrink:0;border-radius:9999px;background:#084BAD;border:3px solid #fff;box-shadow:0 2px 8px rgba(8,75,173,0.45);display:block;"></span>
          <span style="background:#084BAD;color:#fff;font-size:10px;font-weight:700;padding:2px 7px;border-radius:6px;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.2);">${pickup.name.split(" (")[0]}</span>
        </div>`,
      });

      const dropoffIcon = L.divIcon({
        className: "",
        html: `<div style="display:flex;align-items:center;gap:6px;transform:translate(-8px,-8px);">
          <span style="width:16px;height:16px;flex-shrink:0;border-radius:9999px;background:#FF6B00;border:3px solid #fff;box-shadow:0 2px 8px rgba(255,107,0,0.5);display:block;"></span>
          <span style="background:#FF6B00;color:#fff;font-size:10px;font-weight:700;padding:2px 7px;border-radius:6px;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.2);">${dropoff.name.split(" (")[0]}</span>
        </div>`,
      });

      L.marker([pickup.lat, pickup.lng], { icon: pickupIcon }).addTo(group);
      if (pickup.id !== dropoff.id) {
        L.marker([dropoff.lat, dropoff.lng], { icon: dropoffIcon }).addTo(group);
      }

      setLoading(true);
      try {
        const res = await fetch(
          `/api/route?origin_lat=${pickup.lat}&origin_lng=${pickup.lng}&destination_lat=${dropoff.lat}&destination_lng=${dropoff.lng}`
        );
        const data = await res.json();
        if (cancelled) return;

        const coords: [number, number][] =
          Array.isArray(data?.coordinates) && data.coordinates.length > 1
            ? data.coordinates
            : [
                [pickup.lat, pickup.lng],
                [dropoff.lat, dropoff.lng],
              ];

        // Royal Blue casing + Surgical Orange route line
        L.polyline(coords, {
          color: "#084BAD",
          weight: 7,
          opacity: 0.25,
          lineCap: "round",
        }).addTo(group);

        const routeLine = L.polyline(coords, {
          color: "#FF6B00",
          weight: 4,
          opacity: 0.95,
          lineCap: "round",
        }).addTo(group);

        if (pickup.id !== dropoff.id) {
          map.fitBounds(routeLine.getBounds(), { padding: [36, 36] });
        } else {
          map.setView([pickup.lat, pickup.lng], 14);
        }

        if (data?.distanceMeters > 0) {
          const km = (data.distanceMeters / 1000).toFixed(1);
          const mins = Math.max(3, Math.round(data.durationSeconds / 60));
          setRouteMeta({
            distance: `${km} km`,
            duration: `${mins} min`,
            source: data.source,
          });
        } else {
          setRouteMeta({
            distance: fallbackDistance,
            duration: fallbackDuration,
            source: "estimation",
          });
        }
      } catch {
        if (!cancelled) {
          setRouteMeta({
            distance: fallbackDistance,
            duration: fallbackDuration,
            source: "estimation",
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    initAndDraw();

    return () => {
      cancelled = true;
    };
  }, [pickup.id, dropoff.id, pickup.lat, pickup.lng, dropoff.lat, dropoff.lng, pickup.name, dropoff.name, compact, fallbackDistance, fallbackDuration]);

  useEffect(() => {
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div
      className={`relative rounded-2xl bg-[#E8F0FE] border border-[#D0DFF5] overflow-hidden ${
        compact ? "h-48" : "h-72 sm:h-80"
      }`}
    >
      {/* Top Info Pill */}
      <div className="absolute top-2.5 left-2.5 right-2.5 z-[400] flex items-center justify-between gap-2 pointer-events-none">
        <span className="px-2.5 py-1 rounded-lg bg-white/95 border border-[#D0DFF5] text-[11px] font-bold text-[#071A3C] shadow-sm">
          {serviceType === "moto" && "Moto Taxi"}
          {serviceType === "parcel" && "Coursier Colis"}
          {serviceType === "delivery" && "Livraison Commande"}
          {" · Bamako"}
        </span>
        <span className="px-2.5 py-1 rounded-lg bg-[#084BAD] text-white text-[11px] font-bold tabular-nums shadow-sm">
          {loading ? "Calcul du tracé..." : `${routeMeta.distance} · ~${routeMeta.duration}`}
        </span>
      </div>

      {/* Leaflet Map Canvas */}
      <div ref={containerRef} className="w-full h-full z-0 delix-osm-tiles" />
    </div>
  );
}
