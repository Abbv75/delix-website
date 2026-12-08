"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface ShowcaseScreen {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  points: string[];
}

const SCREENS: ShowcaseScreen[] = [
  {
    id: "home",
    label: "Accueil Super-App",
    title: "Action directe dès l'ouverture",
    description:
      "La page d'accueil Delix affiche les services actifs de votre zone à Bamako avec un accès en un geste aux courses Moto Taxi et aux commerces.",
    image: "/images/screens/home.png",
    points: [
      "Champ « Où allez-vous ? » toujours accessible",
      "Filtrage automatique selon votre zone",
      "Mode clair et mode sombre natifs",
    ],
  },
  {
    id: "trajets",
    label: "Suivi & Trajets",
    title: "Suivi en temps réel des courses et livraisons",
    description:
      "Visualisez vos courses Moto Taxi et vos livraisons en cours, consultez l'itinéraire et gardez le contact direct avec votre livreur.",
    image: "/images/screens/trajets.png",
    points: [
      "Statut détaillé : acceptée, en préparation, en route",
      "Historique complet de vos courses et reçus",
      "Notifications push instantanées",
    ],
  },
  {
    id: "documents",
    label: "Sécurité & Contrôle",
    title: "Des partenaires et livreurs vérifiés",
    description:
      "Chaque conducteur Moto Taxi et chaque livreur Delix passe par un contrôle d'identité et de documents avant d'activer son compte.",
    image: "/images/screens/documents.png",
    points: [
      "Pièces d'identité et permis contrôlés",
      "Suivi de conformité sur Delix Livreur",
      "Notation transparente après chaque course",
    ],
  },
  {
    id: "profile",
    label: "Profil & Adresses",
    title: "Vos adresses et préférences enregistrées",
    description:
      "Enregistrez votre domicile, votre bureau et vos repères favoris à Bamako pour commander sans ressaisir vos coordonnées.",
    image: "/images/screens/profile.png",
    points: [
      "Carnet d'adresses maison, travail, favoris",
      "Portefeuille Delix et codes promo",
      "Accès invité pour explorer avant inscription",
    ],
  },
];

export function InteractiveShowcaseSection() {
  const [activeId, setActiveId] = useState("home");
  const current = SCREENS.find((s) => s.id === activeId) ?? SCREENS[0];

  return (
    <section className="py-24 lg:py-32 bg-[#0B1224] border-y border-white/10">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Editorial Selector List */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white leading-[1.08] text-balance">
                Conçue pour l&apos;action en un geste.
              </h2>
              <p className="text-slate-300 text-base sm:text-lg max-w-[55ch] leading-relaxed">
                Explorez les écrans réels de l&apos;application Flutter Delix,
                pensée pour la rapidité sur iOS et Android au Mali.
              </p>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {SCREENS.map((screen) => {
                const isActive = screen.id === activeId;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => setActiveId(screen.id)}
                    className="w-full py-5 text-left transition-colors group flex items-start justify-between gap-4"
                  >
                    <div className="space-y-2 pr-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-2 h-2 rounded-full transition-colors ${
                            isActive ? "bg-[#FF7A00]" : "bg-slate-600 group-hover:bg-slate-400"
                          }`}
                        />
                        <span
                          className={`font-heading text-lg font-bold transition-colors ${
                            isActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                          }`}
                        >
                          {screen.label}
                        </span>
                      </div>

                      {isActive && (
                        <div className="pl-5 space-y-3 pt-1">
                          <p className="text-sm text-slate-300 leading-relaxed">
                            {screen.description}
                          </p>
                          <ul className="space-y-1.5">
                            {screen.points.map((pt) => (
                              <li
                                key={pt}
                                className="flex items-center gap-2 text-xs text-slate-200"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Phone Theatre */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-[290px] sm:w-[320px] rounded-[2.5rem] bg-[#04102B] border border-white/15 p-3 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.85)]">
              <div className="rounded-[1.9rem] overflow-hidden bg-[#080E1C] aspect-[9/19] relative">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.title}
                    initial={{ opacity: 0, filter: "blur(6px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, filter: "blur(6px)" }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
