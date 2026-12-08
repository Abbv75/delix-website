"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Bike,
  Store,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Send,
  Smartphone,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/delix-data";

export default function PartenairesPage() {
  const [role, setRole] = useState<"livreur" | "commercant">("livreur");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [zone, setZone] = useState("ACI 2000");
  const [detail, setDetail] = useState("Moto personnelle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      toast.error("Veuillez renseigner votre nom et votre numéro de téléphone.");
      return;
    }

    toast.success("Candidature enregistrée !", {
      description: `Merci ${name}. Notre équipe à Bamako vous contactera au ${phone} sous 24h.`,
    });

    setName("");
    setPhone("");
  };

  return (
    <div className="pt-28 pb-20 delix-canopy-bg min-h-screen">
      <div className="section-container space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF7A00]/15 border border-[#FF7A00]/35 text-[#FFC178] text-xs font-bold uppercase tracking-wider">
            <TrendingUp className="w-3.5 h-3.5 text-[#FF8C24]" />
            <span>Écosystème Partenaires Delix</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Développez votre activité avec{" "}
            <span className="text-[#FF8C24]">Delix</span>
          </h1>
          <p className="text-[#A9B7D0] text-base sm:text-lg">
            Rejoignez notre réseau de livreurs équipés de l&apos;application{" "}
            <strong className="text-white">Delix Livreur</strong> ou intégrez
            votre commerce sur notre super-app à Bamako.
          </p>
        </div>

        {/* Two Columns */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Livreur Card */}
          <div
            id="livreur"
            className="scroll-mt-28 glass-panel-orange rounded-3xl p-7 sm:p-9 space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FF7A00]/20 border border-[#FF7A00]/40 flex items-center justify-center">
                <Bike className="w-7 h-7 text-[#FF8C24]" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF8C24]">
                  Delix Livreur
                </span>
                <h2 className="font-heading text-2xl font-bold text-white">
                  Livreurs & Moto Taxi
                </h2>
              </div>
            </div>

            <p className="text-sm text-[#A9B7D0] leading-relaxed">
              Acceptez des courses Moto Taxi, des livraisons de repas, de
              supermarché et de colis directement depuis votre smartphone.
            </p>

            <ul className="space-y-3 text-sm text-slate-200">
              {[
                "Revenus attractifs et suivi transparent de vos gains",
                "Application dédiée Delix-livreur (iOS & Android)",
                "Horaires flexibles selon votre disponibilité",
                "Vérification rapide de vos pièces (CNI / Permis)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF8C24] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Commercant Card */}
          <div
            id="commercant"
            className="scroll-mt-28 glass-panel rounded-3xl p-7 sm:p-9 space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#0F6BE9]/20 border border-[#0F6BE9]/40 flex items-center justify-center">
                <Store className="w-7 h-7 text-[#38BDF8]" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                  Commerces & Boutiques
                </span>
                <h2 className="font-heading text-2xl font-bold text-white">
                  Restaurants, Pharmacies & Magasins
                </h2>
              </div>
            </div>

            <p className="text-sm text-[#A9B7D0] leading-relaxed">
              Augmentez votre chiffre d&apos;affaires en vendant directement aux
              utilisateurs Delix de votre zone, sans gérer la flotte de livraison.
            </p>

            <ul className="space-y-3 text-sm text-slate-200">
              {[
                "Visibilité dans les modules Restaurant, Super Marché, Pharmacie ou Boutique",
                "Gestion simplifiée des menus, stocks et horaires",
                "Flotte de livreurs vérifiés prête à récupérer vos commandes",
                "Accompagnement dédié à l'intégration par ecoBoosterLink",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Application Form */}
        <section className="glass-panel rounded-3xl p-6 sm:p-10 max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-heading text-2xl font-bold text-white">
                Pré-inscription Partenaire
              </h2>
              <p className="text-xs text-slate-400">
                Réponse rapide par notre équipe à {COMPANY_INFO.city}
              </p>
            </div>
            <div className="inline-flex rounded-xl bg-[#0B1121] p-1 border border-[#2B3759]">
              <button
                type="button"
                onClick={() => {
                  setRole("livreur");
                  setDetail("Moto personnelle");
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  role === "livreur"
                    ? "bg-[#FF7A00] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Je suis Livreur
              </button>
              <button
                type="button"
                onClick={() => {
                  setRole("commercant");
                  setDetail("Restaurant");
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  role === "commercant"
                    ? "bg-[#0F6BE9] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Je suis Commerçant
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  {role === "livreur" ? "Nom complet *" : "Nom du commerce *"}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={
                    role === "livreur"
                      ? "Ex: Moussa Traoré"
                      : "Ex: Pharmacie du Point G"
                  }
                  className="w-full rounded-xl bg-[#0B1121] border border-[#2B3759] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#0F6BE9]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Téléphone / WhatsApp *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+223 70 00 00 00"
                  className="w-full rounded-xl bg-[#0B1121] border border-[#2B3759] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#0F6BE9]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Quartier principal à Bamako
                </label>
                <input
                  type="text"
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  className="w-full rounded-xl bg-[#0B1121] border border-[#2B3759] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0F6BE9]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  {role === "livreur" ? "Véhicule" : "Catégorie"}
                </label>
                <select
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                  className="w-full rounded-xl bg-[#0B1121] border border-[#2B3759] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0F6BE9]"
                >
                  {role === "livreur" ? (
                    <>
                      <option value="Moto personnelle">Moto personnelle</option>
                      <option value="Scooter / Jakarta">Scooter / Jakarta</option>
                      <option value="Tricycle / Utilitaire">
                        Tricycle / Utilitaire
                      </option>
                    </>
                  ) : (
                    <>
                      <option value="Restaurant">Restaurant / Fast-Food</option>
                      <option value="Super Marché">Super Marché / Alimentation</option>
                      <option value="Pharmacie">Pharmacie / Parapharmacie</option>
                      <option value="Boutique">Boutique / E-commerce</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-[#34D399]" />
                <span>Vos informations restent confidentielles.</span>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF7A00] to-[#FF5500] text-white text-sm font-bold shadow-lg shadow-orange-600/20"
              >
                <Send className="w-4 h-4" />
                <span>Envoyer ma candidature</span>
              </button>
            </div>
          </form>

          <div className="mt-6 pt-5 border-t border-[#2B3759] flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-[#38BDF8]" />
              Besoin d&apos;une réponse immédiate ?
            </span>
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 font-bold hover:underline"
            >
              Écrire sur WhatsApp ({COMPANY_INFO.phoneDisplay})
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
