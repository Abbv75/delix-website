"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DELIX_MODULES } from "@/lib/delix-data";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { WindowParallax } from "@/components/reactbits/WindowParallax";
import { DotGrid } from "@/components/reactbits/DotGrid";

export function ModulesGridSection() {
  const motoTaxi = DELIX_MODULES[0];
  const restaurant = DELIX_MODULES[1];
  const grocery = DELIX_MODULES[2];
  const parcel = DELIX_MODULES[3];
  const pharmacy = DELIX_MODULES[4];
  const shop = DELIX_MODULES[5];

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const colAY = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const colBY = useTransform(scrollYProgress, [0, 1], [40, -14]);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 bg-white overflow-hidden">
      <DotGrid baseColor="rgba(8, 75, 173, 0.08)" gap={34} />
      <div className="section-container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#071A3C] max-w-2xl leading-[1.06] text-balance">
            Six services essentiels en Bento Grid.
          </h2>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#FF6B00] hover:text-[#E65F00] transition-colors shrink-0"
          >
            <span>Explorer le catalogue complet</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* True 12-Column Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Tile 1: Moto Taxi (7 cols, 2 rows tall) */}
          <motion.div
            style={{ y: colAY }}
            className="lg:col-span-7 lg:row-span-2 will-change-transform"
          >
            <SpotlightCard className="h-full rounded-3xl bg-[#F4F8FF] border border-[#D0DFF5] hover:border-[#084BAD] transition-colors duration-300 shadow-[0_14px_40px_-16px_rgba(8,75,173,0.14)]">
              <Link
                href={`/services#${motoTaxi.id}`}
                className="group h-full grid sm:grid-cols-12"
              >
                <WindowParallax
                  src={motoTaxi.bannerImage}
                  alt={motoTaxi.name}
                  className="sm:col-span-6 min-h-[280px] lg:min-h-[460px] bg-[#084BAD]"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="sm:col-span-6 p-7 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <img
                        src={motoTaxi.iconImage}
                        alt={motoTaxi.shortName}
                        className="w-12 h-12 object-contain"
                      />
                      <span className="text-xs font-bold text-[#084BAD] bg-[#E8F0FE] px-3 py-1 rounded-lg tabular-nums">
                        {motoTaxi.eta}
                      </span>
                    </div>
                    <h3 className="font-heading text-3xl font-extrabold text-[#071A3C]">
                      {motoTaxi.name}
                    </h3>
                    <p className="text-sm sm:text-base text-[#35507D] leading-relaxed">
                      {motoTaxi.description}
                    </p>
                    <ul className="space-y-2 pt-2">
                      {motoTaxi.highlights.map((h) => (
                        <li
                          key={h}
                          className="text-xs font-semibold text-[#071A3C] flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF6B00]">
                    <span>Estimer un trajet</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </SpotlightCard>
          </motion.div>

          {/* Tile 2: Restaurant (5 cols, row 1) */}
          <motion.div style={{ y: colBY }} className="lg:col-span-5 will-change-transform">
            <SpotlightCard className="h-full rounded-3xl bg-[#F4F8FF] border border-[#D0DFF5] hover:border-[#084BAD] transition-colors duration-300 shadow-[0_12px_36px_-14px_rgba(8,75,173,0.12)]">
              <Link
                href={`/services#${restaurant.id}`}
                className="group h-full grid sm:grid-cols-12"
              >
                <WindowParallax
                  src={restaurant.bannerImage}
                  alt={restaurant.name}
                  className="sm:col-span-5 min-h-[190px] bg-[#084BAD]"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <img
                        src={restaurant.iconImage}
                        alt={restaurant.shortName}
                        className="w-8 h-8 object-contain"
                      />
                      <span className="text-[11px] font-bold text-[#084BAD] bg-[#E8F0FE] px-2.5 py-0.5 rounded-md tabular-nums">
                        {restaurant.eta}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-extrabold text-[#071A3C]">
                      {restaurant.name}
                    </h3>
                    <p className="text-xs text-[#35507D] leading-relaxed">
                      {restaurant.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#084BAD] group-hover:text-[#FF6B00] transition-colors">
                    <span>Commander</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </SpotlightCard>
          </motion.div>

          {/* Tile 3: Service Coursier / Colis (5 cols, row 2 — Royal Blue Monochrome Anchor) */}
          <motion.div style={{ y: colBY }} className="lg:col-span-5 will-change-transform">
            <SpotlightCard
              spotlightColor="rgba(255, 107, 0, 0.16)"
              className="h-full rounded-3xl bg-[#084BAD] border border-[#0F6BE9] text-white transition-all duration-300 shadow-[0_18px_40px_-14px_rgba(8,75,173,0.35)]"
            >
              <Link
                href={`/services#${parcel.id}`}
                className="group h-full p-6 sm:p-7 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <img
                      src={parcel.iconImage}
                      alt={parcel.shortName}
                      className="w-10 h-10 object-contain"
                    />
                    <span className="text-xs font-bold text-white bg-white/15 px-3 py-1 rounded-lg tabular-nums">
                      {parcel.eta}
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl font-extrabold text-white">
                    {parcel.name}
                  </h3>
                  <p className="text-sm text-blue-100 leading-relaxed">
                    {parcel.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6B00] bg-white px-3.5 py-2 rounded-lg self-start">
                  <span>Envoyer un colis</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </SpotlightCard>
          </motion.div>

          {/* Bottom Bento Row: Super Marché (4) + Pharmacie (4) + Boutique (4) */}
          <div className="lg:col-span-4">
            <SpotlightCard className="h-full rounded-3xl bg-[#F4F8FF] border border-[#D0DFF5] hover:border-[#084BAD] transition-colors">
              <Link
                href={`/services#${grocery.id}`}
                className="group h-full flex flex-col"
              >
                <div className="h-40 overflow-hidden bg-[#084BAD]">
                  <img
                    src={grocery.bannerImage}
                    alt={grocery.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <img
                        src={grocery.iconImage}
                        alt={grocery.shortName}
                        className="w-8 h-8 object-contain"
                      />
                      <span className="text-[11px] font-bold text-[#084BAD] bg-[#E8F0FE] px-2.5 py-0.5 rounded tabular-nums">
                        {grocery.eta}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-extrabold text-[#071A3C]">
                      {grocery.name}
                    </h3>
                    <p className="text-xs text-[#35507D] leading-relaxed">
                      {grocery.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#084BAD] group-hover:text-[#FF6B00] transition-colors">
                    <span>Faire ses courses</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </SpotlightCard>
          </div>

          <div className="lg:col-span-4">
            <SpotlightCard className="h-full rounded-3xl bg-[#E8F0FE] border border-[#C2D6F5] hover:border-[#084BAD] transition-colors">
              <Link
                href={`/services#${pharmacy.id}`}
                className="group h-full p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <img
                      src={pharmacy.iconImage}
                      alt={pharmacy.shortName}
                      className="w-11 h-11 object-contain"
                    />
                    <span className="text-[11px] font-bold text-[#084BAD] bg-white px-2.5 py-1 rounded-md tabular-nums">
                      {pharmacy.eta}
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl font-extrabold text-[#071A3C]">
                    {pharmacy.name}
                  </h3>
                  <p className="text-sm text-[#35507D] leading-relaxed">
                    {pharmacy.description}
                  </p>
                  <div className="h-24 rounded-2xl overflow-hidden bg-[#084BAD]">
                    <img
                      src={pharmacy.bannerImage}
                      alt={pharmacy.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#084BAD] group-hover:text-[#FF6B00] transition-colors">
                  <span>Commander en pharmacie</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </SpotlightCard>
          </div>

          <div className="lg:col-span-4">
            <SpotlightCard className="h-full rounded-3xl bg-[#F4F8FF] border border-[#D0DFF5] hover:border-[#084BAD] transition-colors">
              <Link
                href={`/services#${shop.id}`}
                className="group h-full flex flex-col"
              >
                <div className="h-40 overflow-hidden bg-[#084BAD]">
                  <img
                    src={shop.bannerImage}
                    alt={shop.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <img
                        src={shop.iconImage}
                        alt={shop.shortName}
                        className="w-8 h-8 object-contain"
                      />
                      <span className="text-[11px] font-bold text-[#084BAD] bg-[#E8F0FE] px-2.5 py-0.5 rounded tabular-nums">
                        {shop.eta}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-extrabold text-[#071A3C]">
                      {shop.name}
                    </h3>
                    <p className="text-xs text-[#35507D] leading-relaxed">
                      {shop.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#084BAD] group-hover:text-[#FF6B00] transition-colors">
                    <span>Explorer les boutiques</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
