"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  MapPin,
  Navigation,
  ArrowRight,
  Bike,
  Package,
} from "lucide-react";
import { BAMAKO_ZONES, DELIX_MODULES, estimateDelixPrice } from "@/lib/delix-data";
import { SplitText, RotatingText } from "@/components/reactbits/SplitText";
import { Magnet } from "@/components/reactbits/MagnetButton";
import { MarqueeRow } from "@/components/reactbits/MarqueeRow";
import { DotGrid } from "@/components/reactbits/DotGrid";
import { LeafletBamakoMap } from "@/components/LeafletBamakoMap";

export function HeroSection() {
  const [quickMode, setQuickMode] = useState<"moto" | "parcel">("moto");
  const [pickup, setPickup] = useState("aci2000");
  const [dropoff, setDropoff] = useState("badalabougou");

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const dockY = useTransform(scrollYProgress, [0, 1], [0, -35]);

  const estimation = estimateDelixPrice(quickMode, pickup, dropoff);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[94vh] flex flex-col justify-between pt-28 delix-light-canopy overflow-hidden"
    >
      {/* Interactive Antigravity DotGrid Background */}
      <DotGrid
        dotSize={2.2}
        gap={30}
        proximity={160}
        baseColor="rgba(8, 75, 173, 0.16)"
        activeColor="rgba(15, 107, 233, 0.55)"
        accentColor="rgba(255, 107, 0, 0.65)"
      />

      <div className="section-container relative z-10 flex-1 flex items-center pb-14 lg:pb-16">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center w-full">
          {/* Left Column */}
          <motion.div
            style={{ y: textY }}
            className="lg:col-span-7 space-y-8 will-change-transform"
          >
            <div className="space-y-5">
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold text-[#071A3C] leading-[1.03] text-balance">
                <SplitText text="Bamako bouge avec" />{" "}
                <span className="block sm:inline text-[#FF6B00]">
                  <RotatingText
                    words={[
                      "Moto Taxi.",
                      "Restaurants.",
                      "Supermarchés.",
                      "Coursier Colis.",
                      "Pharmacies.",
                      "Boutiques.",
                    ]}
                  />
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#35507D] max-w-[58ch] leading-relaxed font-medium">
                Delix réunit vos déplacements et vos livraisons à Bamako dans une
                seule super-app claire, rapide et au juste prix en FCFA.
              </p>
            </div>

            {/* Monochrome Blue Fare Console + Surgical Orange Action */}
            <div className="rounded-2xl bg-white border border-[#D0DFF5] p-5 sm:p-6 max-w-xl shadow-[0_24px_60px_-20px_rgba(8,75,173,0.18)]">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E8F0FE]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#084BAD]">
                  Simulateur express
                </span>
                <div className="inline-flex rounded-lg bg-[#F4F8FF] p-1 border border-[#D0DFF5]">
                  <button
                    type="button"
                    onClick={() => setQuickMode("moto")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                      quickMode === "moto"
                        ? "bg-[#084BAD] text-white"
                        : "text-[#35507D] hover:text-[#071A3C]"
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
                        ? "bg-[#084BAD] text-white"
                        : "text-[#35507D] hover:text-[#071A3C]"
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
                    className="text-xs font-semibold text-[#35507D] mb-1.5 flex items-center gap-1.5"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#084BAD]" />
                    Départ
                  </label>
                  <select
                    id="hero-pickup"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="w-full rounded-xl bg-[#F4F8FF] border border-[#D0DFF5] px-3.5 py-2.5 text-sm font-medium text-[#071A3C] focus:outline-none focus:border-[#084BAD]"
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
                    className="text-xs font-semibold text-[#35507D] mb-1.5 flex items-center gap-1.5"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#FF6B00]" />
                    Destination
                  </label>
                  <select
                    id="hero-dropoff"
                    value={dropoff}
                    onChange={(e) => setDropoff(e.target.value)}
                    className="w-full rounded-xl bg-[#F4F8FF] border border-[#D0DFF5] px-3.5 py-2.5 text-sm font-medium text-[#071A3C] focus:outline-none focus:border-[#084BAD]"
                  >
                    {BAMAKO_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-4">
                <LeafletBamakoMap
                  pickupId={pickup}
                  dropoffId={dropoff}
                  serviceType={quickMode}
                  fallbackDistance={estimation.distanceKm}
                  fallbackDuration={estimation.duration}
                  compact
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#35507D] font-medium tabular-nums">
                    {estimation.distanceKm} · ~{estimation.duration}
                  </p>
                  <p className="font-heading text-3xl font-extrabold text-[#071A3C] tabular-nums">
                    {estimation.price.toLocaleString("fr-FR")}{" "}
                    <span className="text-sm font-bold text-[#FF6B00]">FCFA</span>
                  </p>
                </div>
                <Magnet>
                  <Link
                    href="/services#simulateur"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF6B00] hover:bg-[#E65F00] active:translate-y-px text-white text-sm font-bold transition-all shadow-[0_6px_18px_-4px_rgba(255,107,0,0.45)]"
                  >
                    <span>Tous les tarifs</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Magnet>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Parallax Phone + Dock */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div
              style={{ y: phoneY }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[325px] mx-auto will-change-transform"
            >
              <div className="rounded-[2.4rem] bg-[#071A3C] border-4 border-white p-2 shadow-[0_36px_80px_-20px_rgba(8,75,173,0.35)]">
                <div className="rounded-[1.9rem] overflow-hidden bg-white aspect-[9/19]">
                  <img
                    src="/images/screens/home.png"
                    alt="Interface d'accueil Delix"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <motion.div
                style={{ y: dockY }}
                className="mt-4 rounded-2xl bg-white border border-[#D0DFF5] p-2.5 grid grid-cols-6 gap-1.5 shadow-[0_14px_34px_-10px_rgba(8,75,173,0.16)] will-change-transform"
              >
                {DELIX_MODULES.map((mod) => (
                  <Link
                    key={mod.id}
                    href={`/services#${mod.id}`}
                    title={mod.name}
                    className="flex flex-col items-center gap-1 py-1.5 px-1 rounded-xl hover:bg-[#E8F0FE] transition-colors group"
                  >
                    <img
                      src={mod.iconImage}
                      alt={mod.name}
                      className="w-7 h-7 object-contain transition-transform duration-200 group-hover:scale-110"
                    />
                    <span className="text-[10px] font-semibold text-[#35507D] truncate max-w-full">
                      {mod.shortName}
                    </span>
                  </Link>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Marquee Ticker of Bamako Zones */}
      <MarqueeRow
        items={BAMAKO_ZONES.map((z) => z.name)}
        speedSeconds={32}
      />
    </section>
  );
}
