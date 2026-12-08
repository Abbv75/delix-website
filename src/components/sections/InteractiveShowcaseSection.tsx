"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { DotGrid } from "@/components/reactbits/DotGrid";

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

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const phoneParallaxY = useTransform(scrollYProgress, [0, 1], [48, -48]);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#E8F0FE]/60 border-y border-[#D0DFF5] overflow-hidden"
    >
      <DotGrid baseColor="rgba(8, 75, 173, 0.13)" gap={30} />
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Editorial Selector List */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#071A3C] leading-[1.06] text-balance">
                Conçue pour l&apos;action en un geste.
              </h2>
              <p className="text-[#35507D] text-base sm:text-lg max-w-[55ch] leading-relaxed font-medium">
                Explorez les écrans réels de l&apos;application Flutter Delix,
                pensée pour la rapidité sur iOS et Android au Mali.
              </p>
            </div>

            <div className="divide-y divide-[#D0DFF5] border-y border-[#D0DFF5]">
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
                          className={`w-2.5 h-2.5 rounded-full transition-colors ${
                            isActive
                              ? "bg-[#FF6B00]"
                              : "bg-[#B5C9EB] group-hover:bg-[#084BAD]"
                          }`}
                        />
                        <span
                          className={`font-heading text-lg font-extrabold transition-colors ${
                            isActive
                              ? "text-[#071A3C]"
                              : "text-[#35507D] group-hover:text-[#084BAD]"
                          }`}
                        >
                          {screen.label}
                        </span>
                      </div>

                      {isActive && (
                        <div className="pl-5 space-y-3 pt-1">
                          <p className="text-sm text-[#35507D] leading-relaxed">
                            {screen.description}
                          </p>
                          <ul className="space-y-1.5">
                            {screen.points.map((pt) => (
                              <li
                                key={pt}
                                className="flex items-center gap-2 text-xs font-medium text-[#071A3C]"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#084BAD] shrink-0" />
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

          {/* Right: Parallax Phone Theatre */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              style={{ y: phoneParallaxY }}
              className="w-[290px] sm:w-[320px] rounded-[2.5rem] bg-[#071A3C] border-4 border-white p-2.5 shadow-[0_36px_80px_-20px_rgba(8,75,173,0.32)] will-change-transform"
            >
              <div className="rounded-[1.95rem] overflow-hidden bg-white aspect-[9/19] relative">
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
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
