"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Bike, Store, ArrowUpRight, ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Dans quelles zones Delix est-il disponible ?",
    a: "Delix est déployé à Bamako et couvre les principales zones des deux rives (ACI 2000, Hamdallaye, Hippodrome, Badalabougou, Kalaban Coura, Yirimadio, Sénou). Les services affichés s'adaptent automatiquement à votre zone.",
  },
  {
    q: "Puis-je explorer l'application avant de créer un compte ?",
    a: "Oui. L'accès invité vous permet de consulter les restaurants, supermarchés, pharmacies, boutiques et catégories de colis de votre zone. La connexion n'est demandée qu'au moment de valider une course ou une commande.",
  },
  {
    q: "Comment fonctionnent les paiements sur Delix ?",
    a: "Vous pouvez régler vos courses et livraisons en espèces directement auprès du livreur ou du conducteur, ou utiliser votre portefeuille Delix intégré et vos codes promo.",
  },
  {
    q: "Comment devenir livreur ou commerçant partenaire Delix ?",
    a: "Rendez-vous sur la page Partenaires pour soumettre votre candidature (livreur via l'app Delix Livreur, ou restaurant/pharmacie/boutique). Notre équipe à Bamako vous recontacte rapidement.",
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
      {/* Partners Split */}
      <section className="py-20 bg-[#0B1224] border-t border-white/10">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#0F172A] border border-white/10 p-8 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <Bike className="w-7 h-7 text-[#FF7A00]" />
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                  Conduire & livrer avec Delix
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Générez des revenus flexibles à Bamako avec l&apos;application
                  dédiée <strong className="text-white">Delix Livreur</strong> :
                  courses Moto Taxi, livraisons repas, colis et courses.
                </p>
              </div>
              <Link
                href="/partenaires#livreur"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF7A00] hover:bg-[#FF8C24] text-[#080E1C] text-sm font-bold self-start transition-colors"
              >
                <span>Rejoindre la flotte</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="rounded-2xl bg-[#0F172A] border border-white/10 p-8 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <Store className="w-7 h-7 text-[#38BDF8]" />
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                  Vendre sur la super-app
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Restaurants, supermarchés, pharmacies et boutiques : boostez
                  vos ventes en ligne et confiez la livraison à nos coursiers
                  vérifiés.
                </p>
              </div>
              <Link
                href="/partenaires#commercant"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F6BE9] hover:bg-[#1D7AFC] text-white text-sm font-bold self-start transition-colors"
              >
                <span>Ouvrir votre boutique</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[#080E1C]">
        <div className="section-container max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-10">
            Questions fréquentes
          </h2>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full py-5 text-left flex items-center justify-between gap-6"
                  >
                    <span className="font-heading font-semibold text-white text-base sm:text-lg">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#FF7A00] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm text-slate-300 leading-relaxed max-w-[65ch]">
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
      <section id="telecharger" className="py-20 bg-[#080E1C]">
        <div className="section-container">
          <div className="rounded-3xl bg-gradient-to-br from-[#04102B] via-[#084BAD] to-[#0F6BE9] p-8 sm:p-14 border border-white/15">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white leading-[1.08] text-balance">
                  Téléchargez Delix sur iOS et Android.
                </h2>
                <p className="text-blue-100 text-base max-w-xl leading-relaxed">
                  Une seule application pour vos trajets en Moto Taxi, vos repas,
                  vos courses, vos colis et vos achats en pharmacie à Bamako.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => handleStoreClick("App Store")}
                    className="h-12 hover:opacity-90 active:translate-y-px transition-all"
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
                    className="h-12 hover:opacity-90 active:translate-y-px transition-all"
                  >
                    <img
                      src="/images/playStore.png"
                      alt="Disponible sur Google Play"
                      className="h-full w-auto object-contain"
                    />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
                <div className="rounded-2xl bg-[#04102B]/75 border border-white/15 p-5 space-y-1.5">
                  <p className="text-white font-heading font-bold text-lg">
                    Delix Client
                  </p>
                  <p className="text-xs text-blue-100">
                    Commandez vos courses Moto Taxi et livraisons en 1 à 2 gestes.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#04102B]/75 border border-white/15 p-5 space-y-1.5">
                  <p className="text-white font-heading font-bold text-lg">
                    Delix Livreur
                  </p>
                  <p className="text-xs text-blue-100">
                    Recevez les commandes en direct et suivez vos gains en temps réel.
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
