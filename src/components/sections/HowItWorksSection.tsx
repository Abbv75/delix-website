"use client";

import { Compass, Calculator, Radio, Wallet } from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { DotGrid } from "@/components/reactbits/DotGrid";

export function HowItWorksSection() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <DotGrid baseColor="rgba(8, 75, 173, 0.08)" gap={34} />
      <div className="section-container relative z-10">
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#071A3C] max-w-xl mb-12 text-balance">
          De la demande à la livraison, sans friction.
        </h2>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Tile 1 (5 cols) */}
          <SpotlightCard className="md:col-span-5 rounded-3xl bg-[#F4F8FF] border border-[#D0DFF5] p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <Compass className="w-7 h-7 text-[#084BAD]" />
            <div className="space-y-2">
              <h3 className="font-heading text-xl font-extrabold text-[#071A3C]">
                Choisissez le service
              </h3>
              <p className="text-sm text-[#35507D] leading-relaxed">
                Moto Taxi, Restaurant, Super Marché, Colis, Pharmacie ou Boutique
                directement depuis l&apos;accueil selon votre zone à Bamako.
              </p>
            </div>
          </SpotlightCard>

          {/* Tile 2 (7 cols — Monochrome Blue Accent with Surgical Orange Price) */}
          <SpotlightCard
            spotlightColor="rgba(255, 107, 0, 0.14)"
            className="md:col-span-7 rounded-3xl bg-[#084BAD] border border-[#0F6BE9] p-7 sm:p-8 flex flex-col justify-between space-y-6 text-white"
          >
            <div className="flex items-center justify-between">
              <Calculator className="w-7 h-7 text-blue-200" />
              <span className="font-heading text-2xl font-extrabold text-[#FF6B00] bg-white px-3.5 py-1 rounded-xl tabular-nums">
                100% FCFA
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="font-heading text-2xl font-extrabold text-white">
                Prix garanti avant validation
              </h3>
              <p className="text-sm text-blue-100 leading-relaxed max-w-xl">
                Consultez le tarif exact de la course ou des frais de livraison
                ainsi que le délai estimé avant de confirmer. Zéro négociation.
              </p>
            </div>
          </SpotlightCard>

          {/* Tile 3 (7 cols) */}
          <SpotlightCard className="md:col-span-7 rounded-3xl bg-[#E8F0FE] border border-[#C2D6F5] p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <Radio className="w-7 h-7 text-[#FF6B00]" />
            <div className="space-y-2">
              <h3 className="font-heading text-2xl font-extrabold text-[#071A3C]">
                Suivez en temps réel
              </h3>
              <p className="text-sm text-[#35507D] leading-relaxed max-w-xl">
                Suivez la préparation de votre commande, le départ du coursier
                ou l&apos;approche de votre Moto Taxi en direct sur la carte avec
                notifications push instantanées.
              </p>
            </div>
          </SpotlightCard>

          {/* Tile 4 (5 cols) */}
          <SpotlightCard className="md:col-span-5 rounded-3xl bg-[#F4F8FF] border border-[#D0DFF5] p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <Wallet className="w-7 h-7 text-[#084BAD]" />
            <div className="space-y-2">
              <h3 className="font-heading text-xl font-extrabold text-[#071A3C]">
                Payez simplement
              </h3>
              <p className="text-sm text-[#35507D] leading-relaxed">
                Réglez en espèces à la livraison ou via votre portefeuille Delix
                avec historique et reçu instantané.
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
