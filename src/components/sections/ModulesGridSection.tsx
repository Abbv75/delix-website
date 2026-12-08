"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Check } from "lucide-react";
import { DELIX_MODULES } from "@/lib/delix-data";

export function ModulesGridSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#0B1121]">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#FF8C24]">
              6 Verticales Actives
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Tout votre quotidien à Bamako,{" "}
              <span className="text-[#38BDF8]">sans changer d&apos;app</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1A233B] hover:bg-[#232E4D] border border-[#2B3759] text-sm font-semibold text-white transition-colors self-start md:self-auto"
          >
            <span>Voir les tarifs & simulateur</span>
            <ArrowRight className="w-4 h-4 text-[#FF8C24]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DELIX_MODULES.map((mod, idx) => (
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group rounded-3xl bg-[#131B30] border border-[#2B3759] hover:border-[#0F6BE9]/60 overflow-hidden flex flex-col transition-all duration-300 shadow-lg hover:shadow-blue-950/50"
            >
              {/* Banner Image */}
              <div className="relative h-44 overflow-hidden bg-[#061538]">
                <img
                  src={mod.bannerImage}
                  alt={mod.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131B30] via-[#131B30]/30 to-transparent" />

                {/* Top badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#061538]/85 backdrop-blur-md border border-white/10 text-[11px] font-bold text-white">
                    {mod.badgeText}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0B1121]/85 backdrop-blur-md text-[11px] font-semibold text-[#34D399]">
                    <Clock className="w-3 h-3" />
                    {mod.eta}
                  </span>
                </div>

                {/* 3D Icon Pedestal */}
                <div className="absolute bottom-3 left-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#1A233B]/95 border border-[#2B3759] p-2 shadow-lg flex items-center justify-center">
                    <img
                      src={mod.iconImage}
                      alt={mod.shortName}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-white leading-tight">
                      {mod.name}
                    </h3>
                    <p className="text-xs text-[#FF8C24] font-medium">
                      {mod.tagline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <p className="text-sm text-[#A9B7D0] leading-relaxed">
                    {mod.description}
                  </p>
                  <ul className="space-y-2">
                    {mod.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-300"
                      >
                        <Check className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/services#${mod.id}`}
                  className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#1A233B] hover:bg-[#0F6BE9] text-xs font-bold text-white border border-[#2B3759] hover:border-[#0F6BE9] transition-colors"
                >
                  <span>Découvrir {mod.shortName}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
