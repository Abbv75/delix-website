import type { Metadata } from "next";
import {
  Smartphone,
  Server,
  MapPin,
  ShieldCheck,
  Zap,
  Moon,
  Bell,
  Layers,
  Bike,
} from "lucide-react";
import { DotGrid } from "@/components/reactbits/DotGrid";

export const metadata: Metadata = {
  title: "Technologie & Architecture Multi-Services",
  description:
    "Découvrez le socle Flutter (delix-client, Delix-livreur) et le backend Laravel temps réel qui propulsent Delix à Bamako.",
  alternates: { canonical: "/features" },
};

const TECH_PILLARS = [
  {
    icon: Smartphone,
    title: "Super-App Flutter Native (iOS & Android)",
    badge: "delix-client",
    description:
      "Une base de code fluide à 60 FPS avec navigation par modules (Moto Taxi, Restaurant, Super Marché, Colis, Pharmacie, Boutique) et accès invité sans friction.",
    points: [
      "Action avant navigation : recherche de trajet dès l'accueil",
      "Support natif mode clair & mode sombre",
      "Accessibilité : cibles tactiles >= 44pt et redimensionnement du texte",
    ],
  },
  {
    icon: Bike,
    title: "Application Flotte Dédiée",
    badge: "Delix-livreur",
    description:
      "Outil métier temps réel pour les conducteurs Moto Taxi et coursiers à Bamako : réception instantanée des demandes, itinéraire GPS et suivi des revenus.",
    points: [
      "Vérification documentaire intégrée (CNI, permis, véhicule)",
      "Gestion des courses actives et historique détaillé",
      "Portefeuille et tableau de bord de gains",
    ],
  },
  {
    icon: Server,
    title: "Backend Multi-Modules & Zones",
    badge: "Laravel API",
    description:
      "Orchestration centralisée des commandes, courses Moto Taxi et catalogues commerçants avec isolation stricte par moduleId et zoneId.",
    points: [
      "Filtrage géographique en temps réel selon la zone de l'utilisateur",
      "Gestion de panier dédiée par module et par magasin",
      "Notifications push instantanées via Firebase Cloud Messaging",
    ],
  },
];

const CAPABILITIES = [
  {
    icon: MapPin,
    title: "Vérité de zone en temps réel",
    desc: "Seuls les services, commerces et livreurs réellement actifs dans votre secteur à Bamako sont affichés.",
  },
  {
    icon: Zap,
    title: "Switch de module instantané",
    desc: "Passez de Moto Taxi à Restaurant ou Pharmacie sans perdre votre panier ni votre contexte.",
  },
  {
    icon: Moon,
    title: "Design System adaptatif",
    desc: "Palette Bleu Royal (#084BAD) et Orange Mobilité (#FF6B00) calibrée pour la lisibilité en plein soleil comme de nuit.",
  },
  {
    icon: Bell,
    title: "Suivi & Notifications Push",
    desc: "Alertes en direct à chaque étape : acceptation, préparation en cuisine, prise en charge et arrivée.",
  },
  {
    icon: ShieldCheck,
    title: "Sécurité & Contrôle",
    desc: "Authentification sécurisée, validation des livreurs et historique complet de chaque transaction.",
  },
  {
    icon: Layers,
    title: "Architecture évolutive",
    desc: "Conçue par ecoBoosterLink pour intégrer rapidement de nouveaux quartiers, partenaires et services.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="relative pt-28 pb-24 delix-light-canopy min-h-screen overflow-hidden">
      <DotGrid baseColor="rgba(8, 75, 173, 0.12)" gap={32} />
      <div className="section-container relative z-10 space-y-20">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-[#071A3C] tracking-tight text-balance">
            L&apos;ingénierie derrière{" "}
            <span className="text-[#FF6B00]">chaque livraison</span>
          </h1>
          <p className="text-[#35507D] text-base sm:text-lg font-medium">
            Découvrez l&apos;architecture réelle qui relie l&apos;application
            client, l&apos;application livreur et le backend multi-services à
            Bamako.
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid lg:grid-cols-3 gap-6">
          {TECH_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-3xl bg-white border border-[#D0DFF5] p-7 flex flex-col justify-between space-y-6 shadow-[0_12px_36px_-16px_rgba(8,75,173,0.1)]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#E8F0FE] flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#084BAD]" />
                    </div>
                    <span className="px-3 py-1 rounded-md bg-[#F4F8FF] border border-[#D0DFF5] text-[11px] font-mono font-semibold text-[#084BAD]">
                      {pillar.badge}
                    </span>
                  </div>
                  <h2 className="font-heading text-xl font-extrabold text-[#071A3C]">
                    {pillar.title}
                  </h2>
                  <p className="text-sm text-[#35507D] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-3 border-t border-[#E8F0FE]">
                  {pillar.points.map((pt) => (
                    <li
                      key={pt}
                      className="text-xs font-medium text-[#071A3C] flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] mt-1.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Capabilities Bento */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl font-extrabold text-[#071A3C]">
              Conçu pour les conditions réelles du terrain
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="rounded-2xl bg-white border border-[#D0DFF5] p-6 space-y-3"
                >
                  <Icon className="w-6 h-6 text-[#084BAD]" />
                  <h3 className="font-heading text-lg font-extrabold text-[#071A3C]">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-[#35507D] leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
