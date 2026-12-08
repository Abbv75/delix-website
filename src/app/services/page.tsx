"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bike,
  Package,
  ShoppingBag,
  MapPin,
  Navigation,
  Clock,
  Check,
  ArrowRight,
  Calculator,
} from "lucide-react";
import {
  BAMAKO_ZONES,
  DELIX_MODULES,
  estimateDelixPrice,
} from "@/lib/delix-data";

type SimTab = "moto" | "parcel" | "delivery";

export default function ServicesPage() {
  const [tab, setTab] = useState<SimTab>("moto");
  const [pickup, setPickup] = useState("aci2000");
  const [dropoff, setDropoff] = useState("badalabougou");
  const [weightTier, setWeightTier] = useState<"standard" | "heavy">("standard");
  const [deliveryModule, setDeliveryModule] = useState("Restaurant");

  const result = estimateDelixPrice(tab, pickup, dropoff, weightTier);

  return (
    <div className="pt-28 pb-20 delix-canopy-bg min-h-screen">
      <div className="section-container space-y-20">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#0F6BE9]/15 border border-[#0F6BE9]/30 text-[#7BB3FF] text-xs font-bold uppercase tracking-wider">
            6 Services • 1 Super-App
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Nos Services &{" "}
            <span className="text-[#FF8C24]">Simulateur de Tarifs</span>
          </h1>
          <p className="text-[#A9B7D0] text-base sm:text-lg">
            Estimez en quelques secondes le coût de votre trajet Moto Taxi, de
            votre envoi de colis ou de votre livraison de commande à Bamako.
          </p>
        </div>

        {/* 3-Tab Simulator */}
        <section
          id="simulateur"
          className="scroll-mt-28 glass-panel rounded-3xl p-6 sm:p-10 max-w-4xl mx-auto shadow-2xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#2B3759]">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#0F6BE9]/20 border border-[#0F6BE9]/40 flex items-center justify-center">
                <Calculator className="w-5 h-5 text-[#38BDF8]" />
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold text-white">
                  Simulateur Multi-Services Delix
                </h2>
                <p className="text-xs text-slate-400">
                  Tarifs indicatifs en FCFA selon les zones de Bamako
                </p>
              </div>
            </div>

            {/* 3 Tabs */}
            <div className="inline-flex flex-wrap rounded-xl bg-[#0B1121] p-1 border border-[#2B3759] gap-1">
              <button
                type="button"
                onClick={() => setTab("moto")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                  tab === "moto"
                    ? "bg-[#FF7A00] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Bike className="w-3.5 h-3.5" />
                Moto Taxi
              </button>
              <button
                type="button"
                onClick={() => setTab("parcel")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                  tab === "parcel"
                    ? "bg-[#0F6BE9] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Package className="w-3.5 h-3.5" />
                Colis / Coursier
              </button>
              <button
                type="button"
                onClick={() => setTab("delivery")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                  tab === "delivery"
                    ? "bg-[#059669] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Livraison Commande
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5 py-6">
            <div>
              <label className="text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#0F6BE9]" />
                {tab === "delivery"
                  ? "Quartier du commerce / restaurant"
                  : "Point de départ / récupération"}
              </label>
              <select
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="w-full rounded-xl bg-[#0B1121] border border-[#2B3759] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0F6BE9]"
              >
                {BAMAKO_ZONES.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-[#FF7A00]" />
                {tab === "delivery" ? "Votre adresse de livraison" : "Destination"}
              </label>
              <select
                value={dropoff}
                onChange={(e) => setDropoff(e.target.value)}
                className="w-full rounded-xl bg-[#0B1121] border border-[#2B3759] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FF7A00]"
              >
                {BAMAKO_ZONES.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name}
                  </option>
                ))}
              </select>
            </div>

            {tab === "parcel" && (
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Format du colis
                </label>
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setWeightTier("standard")}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      weightTier === "standard"
                        ? "bg-[#0F6BE9]/20 border-[#0F6BE9] text-white"
                        : "bg-[#0B1121] border-[#2B3759] text-slate-400"
                    }`}
                  >
                    <span className="block text-sm font-bold">
                      Pli ou Colis Standard (&lt; 5 kg)
                    </span>
                    <span className="text-xs opacity-80">
                      Documents, petits paquets, enveloppes
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setWeightTier("heavy")}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      weightTier === "heavy"
                        ? "bg-[#0F6BE9]/20 border-[#0F6BE9] text-white"
                        : "bg-[#0B1121] border-[#2B3759] text-slate-400"
                    }`}
                  >
                    <span className="block text-sm font-bold">
                      Colis Volumineux / Fragile (5 - 20 kg)
                    </span>
                    <span className="text-xs opacity-80">
                      Cartons, équipements, commandes e-commerce
                    </span>
                  </button>
                </div>
              </div>
            )}

            {tab === "delivery" && (
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Type de commerce
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Restaurant", "Super Marché", "Pharmacie", "Boutique"].map(
                    (m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setDeliveryModule(m)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                          deliveryModule === m
                            ? "bg-[#059669]/25 border-[#34D399] text-white"
                            : "bg-[#0B1121] border-[#2B3759] text-slate-400"
                        }`}
                      >
                        {m}
                      </button>
                    )
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="pt-5 border-t border-[#2B3759] flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs text-slate-400">
                {tab === "delivery"
                  ? `Frais de livraison ${deliveryModule}`
                  : tab === "parcel"
                  ? "Tarif coursier estimé"
                  : "Tarif course Moto Taxi"}{" "}
                • {result.distanceKm} • ~{result.duration}
              </p>
              <p className="font-heading text-3xl sm:text-4xl font-bold text-white">
                {result.price.toLocaleString("fr-FR")}{" "}
                <span className="text-base text-[#FF8C24]">FCFA</span>
              </p>
            </div>
            <Link
              href="/#telecharger"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#FF7A00] to-[#FF5500] text-white text-sm font-bold shadow-lg shadow-orange-600/20"
            >
              <span>Commander dans l&apos;app</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Detailed 6 Modules */}
        <section className="space-y-8">
          <h2 className="font-heading text-3xl font-bold text-white text-center">
            Détail des 6 Verticales Delix
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {DELIX_MODULES.map((mod) => (
              <div
                key={mod.id}
                id={mod.id}
                className="scroll-mt-28 rounded-3xl bg-[#131B30] border border-[#2B3759] overflow-hidden flex flex-col"
              >
                <div className="relative h-48">
                  <img
                    src={mod.bannerImage}
                    alt={mod.name}
                    className="w-full h-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131B30] via-[#131B30]/35 to-transparent" />
                  <div className="absolute bottom-4 left-5 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#1A233B] border border-[#2B3759] p-2">
                      <img
                        src={mod.iconImage}
                        alt={mod.shortName}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-white">
                        {mod.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#34D399]">
                        <Clock className="w-3.5 h-3.5" />
                        Délai moyen : {mod.eta}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-sm text-[#A9B7D0] leading-relaxed">
                    {mod.description}
                  </p>
                  <ul className="space-y-2">
                    {mod.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs text-slate-200"
                      >
                        <Check className="w-4 h-4 text-[#FF8C24] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
