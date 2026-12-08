"use client";

import { useState } from "react";
import {
  Bike,
  Package,
  ShoppingBag,
  MapPin,
  Navigation,
  Clock,
  Check,
} from "lucide-react";
import {
  BAMAKO_ZONES,
  DELIX_MODULES,
  estimateDelixPrice,
} from "@/lib/delix-data";
import { DotGrid } from "@/components/reactbits/DotGrid";
import { LeafletBamakoMap } from "@/components/LeafletBamakoMap";

type SimTab = "moto" | "parcel" | "delivery";

export default function ServicesPage() {
  const [tab, setTab] = useState<SimTab>("moto");
  const [pickup, setPickup] = useState("aci2000");
  const [dropoff, setDropoff] = useState("badalabougou");
  const [weightTier, setWeightTier] = useState<"standard" | "heavy">("standard");
  const [commerceModule, setCommerceModule] = useState("Restaurant");

  const result = estimateDelixPrice(tab, pickup, dropoff, weightTier);

  return (
    <div className="relative pt-28 pb-24 delix-light-canopy min-h-screen overflow-hidden">
      <DotGrid baseColor="rgba(8, 75, 173, 0.12)" gap={32} />
      <div className="section-container relative z-10 space-y-20">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-[#071A3C] tracking-tight text-balance">
            Tous les services{" "}
            <span className="text-[#FF6B00]">Delix</span> en détail
          </h1>
          <p className="text-[#35507D] text-base sm:text-lg font-medium">
            Estimez le prix de votre trajet Moto Taxi, de votre envoi de colis
            ou de votre livraison de commande en FCFA avant de commander.
          </p>
        </div>

        {/* 3-Tab Interactive Simulator */}
        <section
          id="simulateur"
          className="scroll-mt-28 rounded-3xl bg-white border border-[#D0DFF5] p-6 sm:p-10 max-w-4xl mx-auto shadow-[0_24px_60px_-20px_rgba(8,75,173,0.16)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-[#071A3C]">
                Simulateur de tarif Delix
              </h2>
              <p className="text-xs text-[#35507D] font-medium">
                Estimation en FCFA entre les principaux quartiers de Bamako
              </p>
            </div>

            {/* 3 Tabs */}
            <div className="inline-flex flex-wrap rounded-xl bg-[#F4F8FF] p-1 border border-[#D0DFF5] gap-1">
              <button
                type="button"
                onClick={() => setTab("moto")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                  tab === "moto"
                    ? "bg-[#084BAD] text-white shadow"
                    : "text-[#35507D] hover:text-[#071A3C]"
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
                    ? "bg-[#084BAD] text-white shadow"
                    : "text-[#35507D] hover:text-[#071A3C]"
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
                    ? "bg-[#084BAD] text-white shadow"
                    : "text-[#35507D] hover:text-[#071A3C]"
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Livraison Commande
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="text-xs font-semibold text-[#35507D] mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#084BAD]" />
                {tab === "delivery"
                  ? "Quartier du commerce / restaurant"
                  : "Point de départ / récupération"}
              </label>
              <select
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="w-full rounded-xl bg-[#F4F8FF] border border-[#D0DFF5] px-4 py-3 text-sm font-medium text-[#071A3C] focus:outline-none focus:border-[#084BAD]"
              >
                {BAMAKO_ZONES.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name} ({z.zone})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#35507D] mb-1.5 flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-[#FF6B00]" />
                {tab === "delivery"
                  ? "Adresse de livraison client"
                  : "Destination"}
              </label>
              <select
                value={dropoff}
                onChange={(e) => setDropoff(e.target.value)}
                className="w-full rounded-xl bg-[#F4F8FF] border border-[#D0DFF5] px-4 py-3 text-sm font-medium text-[#071A3C] focus:outline-none focus:border-[#084BAD]"
              >
                {BAMAKO_ZONES.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name} ({z.zone})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {tab === "parcel" && (
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold text-[#35507D]">
                Format du colis :
              </span>
              <button
                type="button"
                onClick={() => setWeightTier("standard")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border ${
                  weightTier === "standard"
                    ? "bg-[#E8F0FE] border-[#084BAD] text-[#084BAD]"
                    : "bg-[#F4F8FF] border-[#D0DFF5] text-[#35507D]"
                }`}
              >
                Pli / Colis standard (&lt; 5 kg)
              </button>
              <button
                type="button"
                onClick={() => setWeightTier("heavy")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border ${
                  weightTier === "heavy"
                    ? "bg-[#E8F0FE] border-[#084BAD] text-[#084BAD]"
                    : "bg-[#F4F8FF] border-[#D0DFF5] text-[#35507D]"
                }`}
              >
                Colis volumineux / Fragile
              </button>
            </div>
          )}

          {tab === "delivery" && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#35507D] mr-1">
                Module :
              </span>
              {["Restaurant", "Super Marché", "Pharmacie", "Boutique"].map(
                (m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setCommerceModule(m)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                      commerceModule === m
                        ? "bg-[#E8F0FE] border-[#084BAD] text-[#084BAD]"
                        : "bg-[#F4F8FF] border-[#D0DFF5] text-[#35507D]"
                    }`}
                  >
                    {m}
                  </button>
                )
              )}
            </div>
          )}

          {/* Live Leaflet Bamako Route Map */}
          <div className="mb-6">
            <LeafletBamakoMap
              pickupId={pickup}
              dropoffId={dropoff}
              serviceType={tab}
              fallbackDistance={result.distanceKm}
              fallbackDuration={result.duration}
            />
          </div>

          {/* Result Banner */}
          <div className="rounded-2xl bg-[#F4F8FF] border border-[#D0DFF5] p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs text-[#35507D] font-medium">
                {tab === "moto" && "Course Moto Taxi estimée"}
                {tab === "parcel" && "Tarif Coursier Colis estimé"}
                {tab === "delivery" && `Frais de livraison (${commerceModule})`}
              </p>
              <p className="font-heading text-3xl font-extrabold text-[#071A3C] tabular-nums">
                {result.price.toLocaleString("fr-FR")}{" "}
                <span className="text-base font-bold text-[#FF6B00]">FCFA</span>
              </p>
            </div>
            <div className="flex items-center gap-6 text-xs">
              <div>
                <span className="block text-[#35507D]">Distance</span>
                <span className="font-bold text-[#071A3C] tabular-nums">{result.distanceKm}</span>
              </div>
              <div>
                <span className="block text-[#35507D]">Temps estimé</span>
                <span className="font-bold text-[#084BAD] flex items-center gap-1 tabular-nums">
                  <Clock className="w-3.5 h-3.5" />
                  {result.duration}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed 6 Modules */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl font-extrabold text-[#071A3C]">
              Les 6 verticales de la super-app
            </h2>
          </div>

          <div className="space-y-6">
            {DELIX_MODULES.map((mod) => (
              <div
                key={mod.id}
                id={mod.id}
                className="scroll-mt-28 rounded-3xl bg-white border border-[#D0DFF5] overflow-hidden grid lg:grid-cols-12 shadow-[0_12px_36px_-16px_rgba(8,75,173,0.1)]"
              >
                <div className="lg:col-span-4 relative min-h-[220px] bg-[#084BAD]">
                  <img
                    src={mod.bannerImage}
                    alt={mod.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                      <div className="flex items-center gap-3">
                        <img
                          src={mod.iconImage}
                          alt={mod.shortName}
                          className="w-10 h-10 object-contain"
                        />
                        <h3 className="font-heading text-2xl font-extrabold text-[#071A3C]">
                          {mod.name}
                        </h3>
                      </div>
                      <span className="px-3 py-1 rounded-md bg-[#E8F0FE] text-xs font-bold text-[#084BAD] tabular-nums">
                        Délai moyen : {mod.eta}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-[#35507D] leading-relaxed">
                      {mod.description}
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3 pt-2">
                    {mod.highlights.map((h) => (
                      <div
                        key={h}
                        className="rounded-xl bg-[#F4F8FF] border border-[#D0DFF5] p-3 flex items-start gap-2 text-xs font-medium text-[#071A3C]"
                      >
                        <Check className="w-4 h-4 text-[#084BAD] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
