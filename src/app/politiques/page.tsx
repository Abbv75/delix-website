import { ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/lib/delix-data";

export default function PolitiquesPage() {
  return (
    <div className="pt-28 pb-20 delix-canopy-bg min-h-screen">
      <div className="section-container max-w-4xl space-y-10">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F6BE9]/15 border border-[#0F6BE9]/30 text-[#7BB3FF] text-xs font-bold uppercase">
            <ShieldCheck className="w-3.5 h-3.5 text-[#34D399]" />
            <span>Transparence & Cadre Légal</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">
            Mentions Légales, Confidentialité & CGU
          </h1>
          <p className="text-sm text-[#A9B7D0]">
            Dernière mise à jour : Décembre 2026 — Plateforme {COMPANY_INFO.brand}
          </p>
        </div>

        <div className="space-y-6">
          <section className="glass-panel rounded-3xl p-6 sm:p-8 space-y-3">
            <h2 className="font-heading text-xl font-bold text-white">
              1. Éditeur de la plateforme
            </h2>
            <p className="text-sm text-[#A9B7D0] leading-relaxed">
              La plateforme <strong>{COMPANY_INFO.brand}</strong> (applications
              mobiles Delix Client, Delix Livreur et site vitrine) est éditée
              et exploitée par <strong>{COMPANY_INFO.company}</strong>, basée à{" "}
              {COMPANY_INFO.city}. Contact : {COMPANY_INFO.email} — Tél :{" "}
              {COMPANY_INFO.phoneDisplay}.
            </p>
          </section>

          <section
            id="confidentialite"
            className="scroll-mt-28 glass-panel rounded-3xl p-6 sm:p-8 space-y-3"
          >
            <h2 className="font-heading text-xl font-bold text-white">
              2. Politique de Confidentialité & Géolocalisation
            </h2>
            <p className="text-sm text-[#A9B7D0] leading-relaxed">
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
            className="scroll-mt-28 glass-panel rounded-3xl p-6 sm:p-8 space-y-3"
          >
            <h2 className="font-heading text-xl font-bold text-white">
              3. Conditions Générales d&apos;Utilisation (CGU)
            </h2>
            <p className="text-sm text-[#A9B7D0] leading-relaxed">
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
