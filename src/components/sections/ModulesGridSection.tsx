"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DELIX_MODULES } from "@/lib/delix-data";

export function ModulesGridSection() {
  const [motoTaxi, restaurant, ...others] = DELIX_MODULES;

  return (
    <section className="py-24 lg:py-32 bg-[#080E1C]">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white max-w-2xl leading-[1.08] text-balance">
            Six services essentiels, réunis dans une seule interface.
          </h2>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#FF7A00] hover:text-[#FF8C24] transition-colors shrink-0"
          >
            <span>Explorer le catalogue complet</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Asymmetric Editorial Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Featured 1: Moto Taxi (Wide Split) */}
          <Link
            href={`/services#${motoTaxi.id}`}
            className="group lg:col-span-7 rounded-2xl bg-[#0F172A] border border-white/10 hover:border-[#FF7A00]/50 overflow-hidden grid sm:grid-cols-12 transition-all duration-300 hover:-translate-y-0.5"
          >
            <div className="sm:col-span-6 relative min-h-[240px] overflow-hidden bg-[#04102B]">
              <img
                src={motoTaxi.bannerImage}
                alt={motoTaxi.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="sm:col-span-6 p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <img
                    src={motoTaxi.iconImage}
                    alt={motoTaxi.shortName}
                    className="w-10 h-10 object-contain"
                  />
                  <span className="text-xs font-semibold text-emerald-400 tabular-nums">
                    {motoTaxi.eta}
                  </span>
                </div>
                <h3 className="font-heading text-2xl font-bold text-white">
                  {motoTaxi.name}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {motoTaxi.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF7A00]">
                <span>Estimer un trajet</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>

          {/* Featured 2: Restaurant */}
          <Link
            href={`/services#${restaurant.id}`}
            className="group lg:col-span-5 rounded-2xl bg-[#0F172A] border border-white/10 hover:border-[#0F6BE9]/60 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-0.5"
          >
            <div className="relative h-48 overflow-hidden bg-[#04102B]">
              <img
                src={restaurant.bannerImage}
                alt={restaurant.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent" />
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-2xl font-bold text-white">
                    {restaurant.name}
                  </h3>
                  <span className="text-xs font-semibold text-emerald-400 tabular-nums">
                    {restaurant.eta}
                  </span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {restaurant.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#38BDF8]">
                <span>Voir les détails</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>

          {/* Remaining 4 Verticals */}
          <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {others.map((mod) => (
              <Link
                key={mod.id}
                href={`/services#${mod.id}`}
                className="group rounded-2xl bg-[#0F172A] border border-white/10 hover:border-white/25 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="relative h-36 overflow-hidden bg-[#04102B]">
                  <img
                    src={mod.bannerImage}
                    alt={mod.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/20 to-transparent" />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <img
                        src={mod.iconImage}
                        alt={mod.shortName}
                        className="w-8 h-8 object-contain"
                      />
                      <span className="text-[11px] font-semibold text-emerald-400 tabular-nums">
                        {mod.eta}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white">
                      {mod.name}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-200 group-hover:text-[#FF7A00] transition-colors">
                    <span>Découvrir</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
