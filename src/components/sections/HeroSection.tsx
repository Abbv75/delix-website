"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Navigation,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Clock,
  CheckCircle2,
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
    <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 delix-canopy-bg overflow-hidden border-b border-[#2B3759]/60">
      {/* Subtle geometric grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#0F6BE9_0.75px,transparent_0.75px)] [background-size:26px_26px] opacity-15 pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F6BE9]/15 border border-[#0F6BE9]/35 text-[#7BB3FF] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#FF8C24]" />
              <span>La Super-App Multi-Services de Bamako</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.08]">
              Mobilité & Livraison{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#38BDF8] via-[#0F6BE9] to-[#FF8C24]">
                en 1 seule app.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#A9B7D0] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Moto Taxi, Restaurants, Supermarchés, Coursier Colis, Pharmacies et
              Boutiques : <strong className="text-white">Delix</strong> réunit
              tous vos besoins du quotidien à Bamako dans une interface rapide,
              transparente et pensée pour l&apos;action immédiate.
            </p>

            {/* Quick Interactive Estimator */}
            <div className="glass-panel p-5 sm:p-6 rounded-3xl shadow-2xl shadow-black/40 max-w-xl mx-auto lg:mx-0 text-left">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7BB3FF]">
                  Estimation rapide FCFA
                </span>
                <div className="inline-flex rounded-xl bg-[#0B1121] p-1 border border-[#2B3759]">
                  <button
                    type="button"
                    onClick={() => setQuickMode("moto")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      quickMode === "moto"
                        ? "bg-[#FF7A00] text-white shadow"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Bike className="w-3.5 h-3.5" />
                    Moto Taxi
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickMode("parcel")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      quickMode === "parcel"
                        ? "bg-[#0F6BE9] text-white shadow"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Package className="w-3.5 h-3.5" />
                    Colis
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="text-[11px] font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0F6BE9]" />
                    Départ
                  </label>
                  <select
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="w-full rounded-xl bg-[#0B1121] border border-[#2B3759] px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#0F6BE9]"
                  >
                    {BAMAKO_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                    <Navigation className="w-3.5 h-3.5 text-[#FF7A00]" />
                    Destination
                  </label>
                  <select
                    value={dropoff}
                    onChange={(e) => setDropoff(e.target.value)}
                    className="w-full rounded-xl bg-[#0B1121] border border-[#2B3759] px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A00]"
                  >
                    {BAMAKO_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#2B3759]">
                <div>
                  <p className="text-xs text-slate-400">
                    Tarif indicatif ({estimation.distanceKm} • ~{estimation.duration})
                  </p>
                  <p className="font-heading text-2xl font-bold text-white">
                    {estimation.price.toLocaleString("fr-FR")}{" "}
                    <span className="text-sm font-semibold text-[#FF8C24]">FCFA</span>
                  </p>
                </div>
                <Link
                  href="/services#simulateur"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F6BE9] hover:bg-[#084BAD] text-white text-sm font-bold transition-colors shadow-lg shadow-blue-600/25"
                >
                  <span>Simulateur complet</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-2 text-xs font-medium text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#34D399]" />
                <span>Livreurs & conducteurs vérifiés</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#FF8C24]" />
                <span>Suivi GPS en temps réel</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8]" />
                <span>6 services dans 1 app</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Real App Preview + 6 Module Tiles */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 relative flex flex-col items-center"
          >
            <div className="relative w-full max-w-[360px] mx-auto">
              {/* Glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#0F6BE9]/30 via-[#38BDF8]/15 to-[#FF7A00]/25 rounded-[2.5rem] blur-2xl -z-10" />

              {/* Phone Frame with Real Screenshot */}
              <div className="rounded-[2.2rem] bg-[#131B30] border-2 border-[#2B3759] p-3 shadow-2xl">
                <div className="rounded-[1.6rem] overflow-hidden bg-[#0B1121] aspect-[9/19] relative">
                  <img
                    src="/images/screens/home.png"
                    alt="Écran d'accueil de l'application Delix Client"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Floating Module Strip */}
              <div className="mt-4 glass-panel rounded-2xl p-3 grid grid-cols-6 gap-2 shadow-xl">
                {DELIX_MODULES.map((mod) => (
                  <Link
                    key={mod.id}
                    href={`/services#${mod.id}`}
                    title={mod.name}
                    className="flex flex-col items-center gap-1 p-1.5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <img
                      src={mod.iconImage}
                      alt={mod.name}
                      className="w-8 h-8 object-contain"
                    />
                    <span className="text-[9px] font-semibold text-slate-300 truncate max-w-full">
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
