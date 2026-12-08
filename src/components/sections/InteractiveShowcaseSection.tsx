"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Smartphone, Sparkles, CheckCircle2 } from "lucide-react";

interface ShowcaseScreen {
  id: string;
  tab: string;
  title: string;
  description: string;
  image: string;
  metricLabel: string;
  metricValue: string;
  points: string[];
}

const SCREENS: ShowcaseScreen[] = [
  {
    id: "home",
    tab: "1. Accueil Super-App",
    title: "Action directe dès l'ouverture",
    description:
      "Inspirée des meilleures super-apps, la page d'accueil Delix affiche vos services actifs par zone (Moto Taxi, Restaurants, Supermarchés, Colis, Pharmacie, Boutique) avec accès en 1 geste.",
    image: "/images/screens/home.png",
    metricLabel: "Services intégrés",
    metricValue: "6 modules",
    points: [
      "Champ « Où allez-vous ? » toujours accessible",
      "Filtrage automatique selon votre zone à Bamako",
      "Mode clair & mode sombre natifs",
    ],
  },
  {
    id: "trajets",
    tab: "2. Suivi & Trajets",
    title: "Suivi temps réel des courses et livraisons",
    description:
      "Visualisez vos courses Moto Taxi et vos livraisons en cours, consultez l'itinéraire sur la carte et gardez le contact direct avec votre livreur.",
    image: "/images/screens/trajets.png",
    metricLabel: "Synchronisation",
    metricValue: "Temps réel",
    points: [
      "Statut détaillé : acceptée, en préparation, en route",
      "Historique complet de vos courses et factures",
      "Notifications push instantanées",
    ],
  },
  {
    id: "documents",
    tab: "3. Sécurité & Vérification",
    title: "Des partenaires et livreurs vérifiés",
    description:
      "Chaque conducteur Moto Taxi et chaque livreur Delix passe par un contrôle d'identité et de documents avant d'activer son compte sur la plateforme.",
    image: "/images/screens/documents.png",
    metricLabel: "Contrôle qualité",
    metricValue: "100% vérifié",
    points: [
      "Pièces d'identité & permis contrôlés",
      "Suivi de conformité sur Delix Livreur",
      "Notation transparente après chaque course",
    ],
  },
  {
    id: "profile",
    tab: "4. Profil & Adresses",
    title: "Vos adresses et préférences enregistrées",
    description:
      "Enregistrez votre domicile, votre bureau et vos points de repère favoris à Bamako pour commander en quelques secondes sans ressaisir vos coordonnées.",
    image: "/images/screens/profile.png",
    metricLabel: "Langues & Accessibilité",
    metricValue: "FR • iOS & Android",
    points: [
      "Carnet d'adresses maison, travail, favoris",
      "Portefeuille Delix & codes promo",
      "Accès invité pour explorer avant inscription",
    ],
  },
];

export function InteractiveShowcaseSection() {
  const [activeId, setActiveId] = useState("home");
  const current = SCREENS.find((s) => s.id === activeId) ?? SCREENS[0];

  return (
    <section className="py-20 lg:py-28 bg-[#10172A] border-y border-[#2B3759]/60 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] bg-[#0F6BE9]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F6BE9]/15 border border-[#0F6BE9]/30 text-[#7BB3FF] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#FF8C24]" />
            <span>Expérience Interactive</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Explorez l&apos;application{" "}
            <span className="text-[#FF8C24]">dans le détail</span>
          </h2>
          <p className="text-[#A9B7D0] text-base sm:text-lg">
            Découvrez les véritables écrans de l&apos;application Flutter Delix,
            conçue pour la rapidité et la simplicité d&apos;utilisation au Mali.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {SCREENS.map((screen) => {
            const isActive = screen.id === activeId;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => setActiveId(screen.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? "bg-[#0F6BE9] text-white shadow-lg shadow-blue-600/30"
                    : "bg-[#1A233B] text-slate-300 border border-[#2B3759] hover:text-white hover:border-[#0F6BE9]/50"
                }`}
              >
                {screen.tab}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-12 gap-10 items-center max-w-5xl mx-auto">
          {/* Phone Display */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-[280px] sm:w-[300px] rounded-[2.2rem] bg-[#061538] border-2 border-[#2B3759] p-3 shadow-2xl">
              <div className="rounded-[1.6rem] overflow-hidden bg-[#0B1121] aspect-[9/19] relative">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.title}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Explanation Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6"
              >
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-[#38BDF8] uppercase tracking-wider">
                    <Smartphone className="w-4 h-4" />
                    <span>Capture réelle Delix</span>
                  </div>
                  <div className="px-3.5 py-1.5 rounded-xl bg-[#0B1121] border border-[#2B3759] text-right">
                    <span className="block text-[10px] text-slate-400 uppercase">
                      {current.metricLabel}
                    </span>
                    <span className="text-sm font-bold text-[#34D399]">
                      {current.metricValue}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                    {current.title}
                  </h3>
                  <p className="text-[#A9B7D0] leading-relaxed">
                    {current.description}
                  </p>
                </div>

                <ul className="space-y-3 pt-2">
                  {current.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-3 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#FF8C24] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
