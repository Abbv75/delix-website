"use client";

import { motion } from "framer-motion";
import { Compass, Calculator, Radio, Wallet } from "lucide-react";

const STEPS = [
  {
    num: "01",
    icon: Compass,
    title: "Choisissez votre service",
    description:
      "Moto Taxi, Restaurant, Super Marché, Colis, Pharmacie ou Boutique : sélectionnez directement ce dont vous avez besoin depuis l'accueil.",
    color: "text-[#38BDF8]",
    bg: "bg-[#0F6BE9]/15 border-[#0F6BE9]/30",
  },
  {
    num: "02",
    icon: Calculator,
    title: "Prix clair avant validation",
    description:
      "Consultez le tarif garanti en FCFA, le délai estimé et les frais de livraison avant de confirmer votre commande ou votre trajet.",
    color: "text-[#FF8C24]",
    bg: "bg-[#FF7A00]/15 border-[#FF7A00]/30",
  },
  {
    num: "03",
    icon: Radio,
    title: "Suivez en temps réel",
    description:
      "Suivez la préparation de votre commande ou l'approche de votre conducteur/livreur sur la carte avec notifications instantanées.",
    color: "text-[#34D399]",
    bg: "bg-[#059669]/15 border-[#059669]/30",
  },
  {
    num: "04",
    icon: Wallet,
    title: "Payez simplement",
    description:
      "Réglez en espèces à la livraison ou via votre portefeuille Delix. Recevez votre reçu et notez la prestation.",
    color: "text-[#7BB3FF]",
    bg: "bg-[#084BAD]/25 border-[#0F6BE9]/30",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#0B1121]">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF8C24]">
            Simple & Immédiat
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
            Comment fonctionne <span className="text-[#0F6BE9]">Delix</span> ?
          </h2>
          <p className="text-[#A9B7D0] text-sm sm:text-base">
            En 1 à 2 gestes depuis votre smartphone, votre besoin est pris en charge.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                className="rounded-3xl bg-[#131B30] border border-[#2B3759] p-6 space-y-4 relative overflow-hidden"
              >
                <span className="absolute top-4 right-5 font-heading text-4xl font-black text-white/5 select-none">
                  {step.num}
                </span>
                <div
                  className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${step.bg}`}
                >
                  <Icon className={`w-6 h-6 ${step.color}`} />
                </div>
                <h3 className="font-heading text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-[#A9B7D0] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
