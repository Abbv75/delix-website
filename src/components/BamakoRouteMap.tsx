"use client";

import { motion } from "framer-motion";
import { BAMAKO_ZONES } from "@/lib/delix-data";

interface BamakoRouteMapProps {
  pickupId: string;
  dropoffId: string;
  serviceType: "moto" | "parcel" | "delivery";
  distanceKm: string;
  duration: string;
  compact?: boolean;
  onSelectZone?: (id: string) => void;
}

// Project Bamako GPS coordinates into SVG space (600 x 380)
const MIN_LNG = -8.05;
const MAX_LNG = -7.905;
const MIN_LAT = 12.52;
const MAX_LAT = 12.675;

function project(lat: number, lng: number) {
  const x = ((lng - MIN_LNG) / (MAX_LNG - MIN_LNG)) * 520 + 40;
  const y = ((MAX_LAT - lat) / (MAX_LAT - MIN_LAT)) * 300 + 40;
  return { x, y };
}

export function BamakoRouteMap({
  pickupId,
  dropoffId,
  serviceType,
  distanceKm,
  duration,
  compact = false,
}: BamakoRouteMapProps) {
  const pickup = BAMAKO_ZONES.find((z) => z.id === pickupId) ?? BAMAKO_ZONES[0];
  const dropoff = BAMAKO_ZONES.find((z) => z.id === dropoffId) ?? BAMAKO_ZONES[1];

  const p1 = project(pickup.lat, pickup.lng);
  const p2 = project(dropoff.lat, dropoff.lng);

  // Smooth curved trajectory between pickup and dropoff
  const midX = (p1.x + p2.x) / 2;
  const midY = (p1.y + p2.y) / 2;
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const ctrlX = midX - dy * 0.22;
  const ctrlY = midY + dx * 0.22;

  const isSame = pickupId === dropoffId;
  const pathD = isSame
    ? `M ${p1.x} ${p1.y} m -16, 0 a 16,16 0 1,0 32,0 a 16,16 0 1,0 -32,0`
    : `M ${p1.x} ${p1.y} Q ${ctrlX} ${ctrlY} ${p2.x} ${p2.y}`;

  const crossesRiver = pickup.zone !== dropoff.zone;

  return (
    <div
      className={`relative rounded-2xl bg-[#E8F0FE] border border-[#D0DFF5] overflow-hidden ${
        compact ? "h-44" : "h-72 sm:h-80"
      }`}
    >
      {/* Top Overlay Badges */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2 pointer-events-none">
        <span className="px-2.5 py-1 rounded-lg bg-white/95 border border-[#D0DFF5] text-[11px] font-bold text-[#071A3C] shadow-sm">
          Bamako · {crossesRiver ? "Traversée Fleuve Niger" : pickup.zone}
        </span>
        <span className="px-2.5 py-1 rounded-lg bg-[#084BAD] text-white text-[11px] font-bold tabular-nums shadow-sm">
          {distanceKm} · ~{duration}
        </span>
      </div>

      {/* Vector Map of Bamako */}
      <svg
        viewBox="0 0 600 380"
        className="w-full h-full object-cover"
        aria-label={`Carte du trajet entre ${pickup.name} et ${dropoff.name}`}
      >
        {/* Subtle Urban Grid */}
        <defs>
          <pattern
            id="bamako-grid"
            width="30"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 30 0 L 0 0 0 30"
              fill="none"
              stroke="rgba(8, 75, 173, 0.08)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="600" height="380" fill="#F4F8FF" />
        <rect width="600" height="380" fill="url(#bamako-grid)" />

        {/* Fleuve Niger (flowing WSW -> ENE through Bamako) */}
        <path
          d="M -20 205 C 120 185, 220 150, 340 155 C 440 160, 520 120, 620 110"
          fill="none"
          stroke="#C7DCFA"
          strokeWidth="28"
          strokeLinecap="round"
        />
        <path
          d="M -20 205 C 120 185, 220 150, 340 155 C 440 160, 520 120, 620 110"
          fill="none"
          stroke="#9FC2F5"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <text
          x="455"
          y="138"
          fill="#35507D"
          fontSize="10"
          fontWeight="700"
          opacity="0.7"
        >
          Fleuve Niger
        </text>

        {/* 3 Bridges */}
        <line x1="175" y1="168" x2="182" y2="195" stroke="#084BAD" strokeWidth="3" opacity="0.35" />
        <line x1="255" y1="150" x2="262" y2="177" stroke="#084BAD" strokeWidth="3" opacity="0.35" />
        <line x1="395" y1="138" x2="402" y2="165" stroke="#084BAD" strokeWidth="3" opacity="0.35" />

        {/* Secondary Zone Nodes */}
        {BAMAKO_ZONES.map((z) => {
          const pt = project(z.lat, z.lng);
          const isEndpoint = z.id === pickupId || z.id === dropoffId;
          if (isEndpoint) return null;
          return (
            <g key={z.id} opacity={0.55}>
              <circle cx={pt.x} cy={pt.y} r="3.5" fill="#8FB2E8" />
              {!compact && (
                <text
                  x={pt.x + 7}
                  y={pt.y + 3}
                  fill="#35507D"
                  fontSize="9"
                  fontWeight="600"
                >
                  {z.name.split(" (")[0]}
                </text>
              )}
            </g>
          );
        })}

        {/* Route Path Shadow */}
        <path
          d={pathD}
          fill="none"
          stroke="rgba(8, 75, 173, 0.18)"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Animated Route Trajectory */}
        <motion.path
          key={`${pickupId}-${dropoffId}-${serviceType}`}
          d={pathD}
          fill="none"
          stroke="#FF6B00"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="8 6"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Pickup Pin (Royal Blue) */}
        <g>
          <circle cx={p1.x} cy={p1.y} r="12" fill="rgba(8, 75, 173, 0.16)" />
          <circle cx={p1.x} cy={p1.y} r="6.5" fill="#084BAD" stroke="#FFFFFF" strokeWidth="2.5" />
          <rect
            x={Math.min(Math.max(p1.x - 42, 8), 490)}
            y={p1.y - 28}
            width="105"
            height="19"
            rx="6"
            fill="#084BAD"
          />
          <text
            x={Math.min(Math.max(p1.x - 42, 8), 490) + 52}
            y={p1.y - 15}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="700"
          >
            {pickup.name.split(" (")[0]}
          </text>
        </g>

        {/* Dropoff Pin (Surgical Orange) */}
        {!isSame && (
          <g>
            <circle cx={p2.x} cy={p2.y} r="14" fill="rgba(255, 107, 0, 0.2)" />
            <circle cx={p2.x} cy={p2.y} r="7" fill="#FF6B00" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect
              x={Math.min(Math.max(p2.x - 48, 8), 485)}
              y={p2.y + 12}
              width="112"
              height="19"
              rx="6"
              fill="#FF6B00"
            />
            <text
              x={Math.min(Math.max(p2.x - 48, 8), 485) + 56}
              y={p2.y + 25}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9.5"
              fontWeight="700"
            >
              {dropoff.name.split(" (")[0]}
            </text>
          </g>
        )}
      </svg>

      {/* Bottom Legend */}
      {!compact && (
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-semibold text-[#35507D] pointer-events-none">
          <div className="flex items-center gap-3 bg-white/90 px-3 py-1.5 rounded-lg border border-[#D0DFF5]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#084BAD]" />
              Départ
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B00]" />
              Arrivée
            </span>
          </div>
          <span className="bg-white/90 px-2.5 py-1.5 rounded-lg border border-[#D0DFF5] text-[#084BAD]">
            {serviceType === "moto" && "Moto Taxi"}
            {serviceType === "parcel" && "Coursier Colis"}
            {serviceType === "delivery" && "Livraison Commande"}
          </span>
        </div>
      )}
    </div>
  );
}
