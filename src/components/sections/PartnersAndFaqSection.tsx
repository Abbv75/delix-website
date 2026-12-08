"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Bike,
  Store,
  ArrowRight,
  ChevronDown,
  Smartphone,
  ShieldCheck,
} from "lucide-react";

const FAQS = [
  {
    q: "Dans quelles zones Delix est-il disponible ?",
    a: "Delix est déployé à Bamako et couvre les principales zones des deux rives (ACI 2000, Hamdallaye, Hippodrome, Badalabougou, Kalaban Coura, Yirimadio, Sénou, etc.). Les services affichés s'adaptent automatiquement à votre zone.",
  },
  {
    q: "Puis-je explorer l'application avant de créer un compte ?",
    a: "Oui ! L'accès invité vous permet de consulter les restaurants, supermarchés, pharmacies, boutiques et catégories de colis de votre zone. La connexion n'est demandée qu'au moment de valider une course Moto Taxi ou une commande.",
  },
  {
    q: "Comment fonctionnent les paiements sur Delix ?",
    a: "Vous pouvez régler vos courses et livraisons en espèces directement auprès du livreur/conducteur, ou utiliser votre portefeuille Delix intégré et vos codes promo.",
  },
  {
    q: "Comment devenir livreur ou commerçant partenaire Delix ?",
    a: "Rendez-vous sur notre page Partenaires pour soumettre votre candidature (livreur moto/coursier via l'app Delix Livreur, ou restaurant/pharmacie/boutique). Notre équipe à Bamako vous recontacte rapidement.",
  },
];

export function PartnersAndFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const handleStoreClick = (storeName: string) => {
    toast.info(`Application Delix sur ${storeName}`, {
      description:
        "Les liens directs App Store & Google Play sont en cours de finalisation. Contactez-nous au +223 74 04 33 39 pour obtenir l'accès anticipé.",
    });
  };

  return (
    <>
      {/* Partners Dual CTA */}
      <section className="py-20 bg-[#10172A] border-t border-[#2B3759]/60">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Livreurs */}
            <div className="glass-panel-orange rounded-3xl p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FF7A00]/20 border border-[#FF7A00]/40 flex items-center justify-center">
                  <Bike className="w-6 h-6 text-[#FF8C24]" />
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                  Devenez Livreur ou Conducteur Delix
                </h3>
                <p className="text-[#A9B7D0] text-sm sm:text-base leading-relaxed">
                  Générez des revenus flexibles à Bamako avec l&apos;application
                  dédiée <strong className="text-white">Delix Livreur</strong> :
                  courses Moto Taxi, livraisons repas, colis et courses.
                </p>
              </div>
              <Link
                href="/partenaires#livreur"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#FF7A00] to-[#FF5500] text-white text-sm font-bold self-start shadow-lg shadow-orange-600/20 hover:opacity-95 transition-opacity"
              >
                <span>Rejoindre la flotte</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Commerçants */}
            <div className="glass-panel rounded-3xl p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0F6BE9]/20 border border-[#0F6BE9]/40 flex items-center justify-center">
                  <Store className="w-6 h-6 text-[#38BDF8]" />
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                  Ouvrez votre boutique sur Delix
                </h3>
                <p className="text-[#A9B7D0] text-sm sm:text-base leading-relaxed">
                  Restaurants, supermarchés, pharmacies et boutiques : boostez
                  vos ventes en ligne et confiez la logistique à nos livreurs
                  vérifiés.
                </p>
              </div>
              <Link
                href="/partenaires#commercant"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F6BE9] hover:bg-[#084BAD] text-white text-sm font-bold self-start shadow-lg shadow-blue-600/20 transition-colors"
              >
                <span>Devenir partenaire</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[#0B1121]">
        <div className="section-container max-w-4xl">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
              Questions Fréquentes
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
              Tout savoir sur Delix
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-[#131B30] border border-[#2B3759] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-heading font-bold text-white text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#FF8C24] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#A9B7D0] leading-relaxed border-t border-[#2B3759]/50 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Download CTA */}
      <section id="telecharger" className="py-20 bg-[#0B1121]">
        <div className="section-container">
          <div className="rounded-[2.2rem] bg-gradient-to-br from-[#062C6E] via-[#084BAD] to-[#0F6BE9] p-8 sm:p-12 lg:p-16 border border-blue-400/25 shadow-2xl relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#FF7A00]/20 blur-3xl pointer-events-none" />
            <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold">
                  <Smartphone className="w-3.5 h-3.5 text-[#FFC178]" />
                  <span>Disponible sur iOS & Android</span>
                </div>
                <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  Téléchargez Delix et simplifiez votre quotidien.
                </h2>
                <p className="text-[#D7E8FF] text-base max-w-xl">
                  Une seule application pour vos trajets en Moto Taxi, vos repas,
                  vos courses, vos colis et vos achats en pharmacie à Bamako.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => handleStoreClick("App Store")}
                    className="h-12 hover:scale-[1.03] transition-transform"
                  >
                    <img
                      src="/images/appStore.png"
                      alt="Télécharger sur l'App Store"
                      className="h-full w-auto object-contain"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStoreClick("Google Play")}
                    className="h-12 hover:scale-[1.03] transition-transform"
                  >
                    <img
                      src="/images/playStore.png"
                      alt="Disponible sur Google Play"
                      className="h-full w-auto object-contain"
                    />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4">
                <div className="rounded-2xl bg-[#061538]/70 backdrop-blur-md border border-white/15 p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[#34D399] text-xs font-bold uppercase">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Application Client</span>
                  </div>
                  <p className="text-white font-bold">Delix (iOS & Android)</p>
                  <p className="text-xs text-[#D7E8FF]">
                    Commandez vos courses et livraisons en 1 à 2 gestes.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#061538]/70 backdrop-blur-md border border-white/15 p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[#FFC178] text-xs font-bold uppercase">
                    <Bike className="w-4 h-4" />
                    <span>Application Livreur</span>
                  </div>
                  <p className="text-white font-bold">Delix Livreur</p>
                  <p className="text-xs text-[#D7E8FF]">
                    Recevez les commandes en direct et suivez vos gains.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
