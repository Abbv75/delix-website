"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DELIX_MODULES } from "@/lib/delix-data";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { WindowParallax } from "@/components/reactbits/WindowParallax";

export function ModulesGridSection() {
  const [motoTaxi, restaurant, ...others] = DELIX_MODULES;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftCardY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [44, -16]);
  const bottomRowY = useTransform(scrollYProgress, [0, 1], [30, -20]);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-white">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#071A3C] max-w-2xl leading-[1.06] text-balance">
            Six services essentiels, réunis dans une seule interface.
          </h2>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#FF6B00] hover:text-[#E65F00] transition-colors shrink-0"
          >
            <span>Explorer le catalogue complet</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Asymmetric Editorial Bento with SpotlightCard + WindowParallax */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured 1: Moto Taxi */}
          <motion.div style={{ y: leftCardY }} className="lg:col-span-7 will-change-transform">
            <SpotlightCard className="h-full rounded-2xl bg-[#F4F8FF] border border-[#D0DFF5] hover:border-[#084BAD] transition-colors duration-300 shadow-[0_12px_36px_-14px_rgba(8,75,173,0.12)]">
              <Link
                href={`/services#${motoTaxi.id}`}
                className="group h-full grid sm:grid-cols-12"
              >
                <WindowParallax
                  src={motoTaxi.bannerImage}
                  alt={motoTaxi.name}
                  className="sm:col-span-6 min-h-[250px] bg-[#084BAD]"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="sm:col-span-6 p-7 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <img
                        src={motoTaxi.iconImage}
                        alt={motoTaxi.shortName}
                        className="w-10 h-10 object-contain"
                      />
                      <span className="text-xs font-bold text-[#084BAD] bg-[#E8F0FE] px-2.5 py-1 rounded-md tabular-nums">
                        {motoTaxi.eta}
                      </span>
                    </div>
                    <h3 className="font-heading text-2xl font-extrabold text-[#071A3C]">
                      {motoTaxi.name}
                    </h3>
                    <p className="text-sm text-[#35507D] leading-relaxed">
                      {motoTaxi.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6B00]">
                    <span>Estimer un trajet</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </SpotlightCard>
          </motion.div>

          {/* Featured 2: Restaurant */}
          <motion.div style={{ y: rightCardY }} className="lg:col-span-5 will-change-transform">
            <SpotlightCard className="h-full rounded-2xl bg-[#F4F8FF] border border-[#D0DFF5] hover:border-[#084BAD] transition-colors duration-300 shadow-[0_12px_36px_-14px_rgba(8,75,173,0.12)]">
              <Link
                href={`/services#${restaurant.id}`}
                className="group h-full flex flex-col"
              >
                <WindowParallax
                  src={restaurant.bannerImage}
                  alt={restaurant.name}
                  className="h-48 bg-[#084BAD]"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading text-2xl font-extrabold text-[#071A3C]">
                        {restaurant.name}
                      </h3>
                      <span className="text-xs font-bold text-[#084BAD] bg-[#E8F0FE] px-2.5 py-1 rounded-md tabular-nums">
                        {restaurant.eta}
                      </span>
                    </div>
                    <p className="text-sm text-[#35507D] leading-relaxed">
                      {restaurant.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#084BAD] group-hover:text-[#FF6B00] transition-colors">
                    <span>Voir les détails</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </SpotlightCard>
          </motion.div>

          {/* Remaining 4 Verticals */}
          <motion.div
            style={{ y: bottomRowY }}
            className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 will-change-transform"
          >
            {others.map((mod) => (
              <SpotlightCard
                key={mod.id}
                className="rounded-2xl bg-[#F4F8FF] border border-[#D0DFF5] hover:border-[#084BAD] transition-all duration-300 hover:-translate-y-0.5"
              >
                <Link
                  href={`/services#${mod.id}`}
                  className="group h-full flex flex-col"
                >
                  <div className="relative h-36 overflow-hidden bg-[#084BAD]">
                    <img
                      src={mod.bannerImage}
                      alt={mod.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <img
                          src={mod.iconImage}
                          alt={mod.shortName}
                          className="w-8 h-8 object-contain"
                        />
                        <span className="text-[11px] font-bold text-[#084BAD] bg-[#E8F0FE] px-2 py-0.5 rounded tabular-nums">
                          {mod.eta}
                        </span>
                      </div>
                      <h3 className="font-heading text-lg font-extrabold text-[#071A3C]">
                        {mod.name}
                      </h3>
                      <p className="text-xs text-[#35507D] leading-relaxed">
                        {mod.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#084BAD] group-hover:text-[#FF6B00] transition-colors">
                      <span>Découvrir</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </SpotlightCard>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
