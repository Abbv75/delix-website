import type { Metadata } from "next";
import { COMPANY_INFO } from "@/lib/delix-data";
import { DotGrid } from "@/components/reactbits/DotGrid";

export const metadata: Metadata = {
  title: "Mentions Légales, Confidentialité & CGU",
  description:
    "Consultez les mentions légales d'ecoBoosterLink, la politique de confidentialité et les conditions générales d'utilisation de Delix.",
  alternates: { canonical: "/politiques" },
};

export default function PolitiquesPage() {
  return (
    <div className="relative pt-28 pb-24 delix-light-canopy min-h-screen overflow-hidden">
      <DotGrid baseColor="rgba(8, 75, 173, 0.10)" gap={34} />
      <div className="section-container relative z-10 max-w-4xl space-y-10">
        <div className="space-y-3">
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#071A3C]">
            Mentions Légales, Confidentialité & CGU
          </h1>
          <p className="text-sm text-[#35507D] font-medium">
            Dernière mise à jour : Décembre 2026 — Plateforme {COMPANY_INFO.brand}
          </p>
        </div>

        <div className="space-y-6">
          <section className="rounded-3xl bg-white border border-[#D0DFF5] p-6 sm:p-8 space-y-3">
            <h2 className="font-heading text-xl font-extrabold text-[#071A3C]">
              1. Éditeur de la plateforme
            </h2>
            <p className="text-sm text-[#35507D] leading-relaxed">
              La plateforme <strong className="text-[#071A3C]">{COMPANY_INFO.brand}</strong> (applications
              mobiles Delix Client, Delix Livreur et site vitrine) est éditée
              et exploitée par <strong className="text-[#071A3C]">{COMPANY_INFO.company}</strong>, basée à{" "}
              {COMPANY_INFO.city}. Contact : {COMPANY_INFO.email} — Tél :{" "}
              {COMPANY_INFO.phoneDisplay}.
            </p>
          </section>

          <section
            id="confidentialite"
            className="scroll-mt-28 rounded-3xl bg-white border border-[#D0DFF5] p-6 sm:p-8 space-y-3"
          >
            <h2 className="font-heading text-xl font-extrabold text-[#071A3C]">
              2. Politique de Confidentialité & Géolocalisation
            </h2>
            <p className="text-sm text-[#35507D] leading-relaxed">
              Les données de localisation (latitude/longitude et zone) sont
              utilisées uniquement pour afficher les services disponibles dans
              votre secteur à Bamako, calculer les tarifs et permettre le suivi
              de votre course Moto Taxi ou livraison en temps réel. Vos adresses
              enregistrées et historiques de commandes restent strictement
              confidentiels et ne sont jamais revendus à des tiers.
            </p>
          </section>

          <section
            id="cgu"
            className="scroll-mt-28 rounded-3xl bg-white border border-[#D0DFF5] p-6 sm:p-8 space-y-3"
          >
            <h2 className="font-heading text-xl font-extrabold text-[#071A3C]">
              3. Conditions Générales d&apos;Utilisation (CGU)
            </h2>
            <p className="text-sm text-[#35507D] leading-relaxed">
              L&apos;utilisation des services Moto Taxi, Restaurant, Super
              Marché, Coursier Colis, Pharmacie et Boutique implique le respect
              des tarifs affichés lors de la validation, la fourniture
              d&apos;une adresse et d&apos;un numéro joignables à la livraison,
              ainsi que le respect mutuel entre clients, commerçants et
              livreurs partenaires.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
