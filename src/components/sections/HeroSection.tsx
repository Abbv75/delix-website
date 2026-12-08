"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Navigation,
  ArrowRight,
  Bike,
  Package,
} from "lucide-react";
import { BAMAKO_ZONES, DELIX_MODULES, estimateDelixPrice } from "@/lib/delix-data";

export function HeroSection() {
  const [quickMode, setQuickMode] = useState<"moto" | "parcel">("moto");
  const [pickup, setPickup] = useState("aci2000");
  const [dropoff, setDropoff] = useState("badalabougou");

  const estimation = estimateDelixPrice(quickMode, pickup, dropoff);

  return (
    <section className="relative min-h-[92vh] flex items-center pt-28 pb-16 lg:pt-32 lg:pb-20 delix-canopy-bg overflow-hidden border-b border-white/10">
      {/* Subtle architectural route lines in SVG */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
        viewBox="0 0 1440 900"
        fill="none"
      >
        <path
          d="M-80 620 C 320 520, 620 680, 1020 420 C 1220 290, 1380 310, 1520 240"
          stroke="#38BDF8"
          strokeWidth="2"
          strokeDasharray="8 8"
        />
        <path
          d="M-40 760 C 380 660, 740 740, 1140 520 C 1300 430, 1400 450, 1520 410"
          stroke="#FF7A00"
          strokeWidth="1.5"
        />
      </svg>

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Direct Authority Typography + Route Console */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-5">
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-[4.25rem] font-bold text-white leading-[1.03] text-balance">
                Mobilité et livraison unifiées{" "}
                <span className="text-[#FF7A00]">à Bamako.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-[60ch] leading-relaxed">
                Moto Taxi, restaurants, supermarchés, coursier colis, pharmacies et
                boutiques locales. Delix réunit vos déplacements et vos commandes
                dans une seule super-app, au juste prix en FCFA.
              </p>
            </div>

            {/* Crisp Interactive Fare Console */}
            <div className="rounded-2xl bg-[#0F172A]/90 border border-white/12 p-5 sm:p-6 max-w-xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Simulateur express
                </span>
                <div className="inline-flex rounded-lg bg-[#080E1C] p-1 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setQuickMode("moto")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                      quickMode === "moto"
                        ? "bg-[#FF7A00] text-[#080E1C]"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <Bike className="w-3.5 h-3.5" />
                    Moto Taxi
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickMode("parcel")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                      quickMode === "parcel"
                        ? "bg-[#0F6BE9] text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <Package className="w-3.5 h-3.5" />
                    Colis
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 mb-5">
                <div>
                  <label
                    htmlFor="hero-pickup"
                    className="text-xs font-medium text-slate-400 mb-1.5 flex items-center gap-1.5"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
                    Départ
                  </label>
                  <select
                    id="hero-pickup"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="w-full rounded-xl bg-[#080E1C] border border-white/12 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0F6BE9]"
                  >
                    {BAMAKO_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hero-dropoff"
                    className="text-xs font-medium text-slate-400 mb-1.5 flex items-center gap-1.5"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#FF7A00]" />
                    Destination
                  </label>
                  <select
                    id="hero-dropoff"
                    value={dropoff}
                    onChange={(e) => setDropoff(e.target.value)}
                    className="w-full rounded-xl bg-[#080E1C] border border-white/12 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A00]"
                  >
                    {BAMAKO_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-400 tabular-nums">
                    {estimation.distanceKm} · ~{estimation.duration}
                  </p>
                  <p className="font-heading text-3xl font-bold text-white tabular-nums">
                    {estimation.price.toLocaleString("fr-FR")}{" "}
                    <span className="text-sm font-bold text-[#FF7A00]">FCFA</span>
                  </p>
                </div>
                <Link
                  href="/services#simulateur"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F6BE9] hover:bg-[#1D7AFC] active:translate-y-px text-white text-sm font-bold transition-all"
                >
                  <span>Tous les tarifs</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Real App Frame + 6 Verticales Dock */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="w-full max-w-[330px] mx-auto">
              <div className="rounded-[2.4rem] bg-[#04102B] border border-white/15 p-2.5 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.85)]">
                <div className="rounded-[1.85rem] overflow-hidden bg-[#080E1C] aspect-[9/19]">
                  <img
                    src="/images/screens/home.png"
                    alt="Interface d'accueil Delix"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-[#0F172A]/90 border border-white/10 p-2.5 grid grid-cols-6 gap-1.5">
                {DELIX_MODULES.map((mod) => (
                  <Link
                    key={mod.id}
                    href={`/services#${mod.id}`}
                    title={mod.name}
                    className="flex flex-col items-center gap-1 py-1.5 px-1 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <img
                      src={mod.iconImage}
                      alt={mod.name}
                      className="w-7 h-7 object-contain transition-transform duration-200 group-hover:scale-110"
                    />
                    <span className="text-[10px] font-medium text-slate-300 truncate max-w-full">
                      {mod.shortName}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
