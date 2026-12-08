"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Bike,
  Store,
  CheckCircle2,
  ShieldCheck,
  Send,
  Smartphone,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/delix-data";
import { DotGrid } from "@/components/reactbits/DotGrid";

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
    <div className="relative pt-28 pb-24 delix-light-canopy min-h-screen overflow-hidden">
      <DotGrid baseColor="rgba(8, 75, 173, 0.12)" gap={32} />
      <div className="section-container relative z-10 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-[#071A3C] tracking-tight text-balance">
            Développez votre activité avec{" "}
            <span className="text-[#FF6B00]">Delix</span>
          </h1>
          <p className="text-[#35507D] text-base sm:text-lg font-medium">
            Rejoignez notre réseau de livreurs équipés de l&apos;application{" "}
            <strong className="text-[#071A3C]">Delix Livreur</strong> ou intégrez
            votre commerce sur notre super-app à Bamako.
          </p>
        </div>

        {/* Two Columns */}
        <div className="grid lg:grid-cols-2 gap-8">
          <div
            id="livreur"
            className="scroll-mt-28 rounded-3xl bg-white border border-[#D0DFF5] p-7 sm:p-9 space-y-6 shadow-[0_12px_36px_-16px_rgba(8,75,173,0.1)]"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#E8F0FE] flex items-center justify-center">
                <Bike className="w-7 h-7 text-[#FF6B00]" />
              </div>
              <div>
                <h2 className="font-heading text-2xl font-extrabold text-[#071A3C]">
                  Livreurs & Moto Taxi
                </h2>
                <p className="text-xs font-bold text-[#084BAD]">Delix Livreur</p>
              </div>
            </div>

            <p className="text-sm text-[#35507D] leading-relaxed">
              Acceptez des courses Moto Taxi, des livraisons de repas, de
              supermarché et de colis directement depuis votre smartphone.
            </p>

            <ul className="space-y-3 text-sm text-[#071A3C]">
              {[
                "Revenus attractifs et suivi transparent de vos gains",
                "Application dédiée Delix-livreur (iOS & Android)",
                "Horaires flexibles selon votre disponibilité",
                "Vérification rapide de vos pièces (CNI / Permis)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#084BAD] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            id="commercant"
            className="scroll-mt-28 rounded-3xl bg-white border border-[#D0DFF5] p-7 sm:p-9 space-y-6 shadow-[0_12px_36px_-16px_rgba(8,75,173,0.1)]"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#E8F0FE] flex items-center justify-center">
                <Store className="w-7 h-7 text-[#084BAD]" />
              </div>
              <div>
                <h2 className="font-heading text-2xl font-extrabold text-[#071A3C]">
                  Restaurants, Pharmacies & Magasins
                </h2>
                <p className="text-xs font-bold text-[#084BAD]">Commerces & Boutiques</p>
              </div>
            </div>

            <p className="text-sm text-[#35507D] leading-relaxed">
              Augmentez votre chiffre d&apos;affaires en vendant directement aux
              utilisateurs Delix de votre zone, sans gérer la flotte de livraison.
            </p>

            <ul className="space-y-3 text-sm text-[#071A3C]">
              {[
                "Visibilité dans les modules Restaurant, Super Marché, Pharmacie ou Boutique",
                "Gestion simplifiée des menus, stocks et horaires",
                "Flotte de livreurs vérifiés prête à récupérer vos commandes",
                "Accompagnement dédié à l'intégration par ecoBoosterLink",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#084BAD] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Application Form */}
        <section className="rounded-3xl bg-white border border-[#D0DFF5] p-6 sm:p-10 max-w-3xl mx-auto shadow-[0_24px_60px_-20px_rgba(8,75,173,0.15)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-[#071A3C]">
                Pré-inscription Partenaire
              </h2>
              <p className="text-xs text-[#35507D]">
                Réponse rapide par notre équipe à {COMPANY_INFO.city}
              </p>
            </div>
            <div className="inline-flex rounded-xl bg-[#F4F8FF] p-1 border border-[#D0DFF5]">
              <button
                type="button"
                onClick={() => {
                  setRole("livreur");
                  setDetail("Moto personnelle");
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  role === "livreur"
                    ? "bg-[#084BAD] text-white"
                    : "text-[#35507D] hover:text-[#071A3C]"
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
                    ? "bg-[#084BAD] text-white"
                    : "text-[#35507D] hover:text-[#071A3C]"
                }`}
              >
                Je suis Commerçant
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#35507D] mb-1.5">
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
                  className="w-full rounded-xl bg-[#F4F8FF] border border-[#D0DFF5] px-4 py-3 text-sm text-[#071A3C] placeholder:text-[#7E96BF] focus:outline-none focus:border-[#084BAD]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#35507D] mb-1.5">
                  Téléphone / WhatsApp *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+223 70 00 00 00"
                  className="w-full rounded-xl bg-[#F4F8FF] border border-[#D0DFF5] px-4 py-3 text-sm text-[#071A3C] placeholder:text-[#7E96BF] focus:outline-none focus:border-[#084BAD]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#35507D] mb-1.5">
                  Quartier principal à Bamako
                </label>
                <input
                  type="text"
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  className="w-full rounded-xl bg-[#F4F8FF] border border-[#D0DFF5] px-4 py-3 text-sm text-[#071A3C] focus:outline-none focus:border-[#084BAD]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#35507D] mb-1.5">
                  {role === "livreur" ? "Véhicule" : "Catégorie"}
                </label>
                <select
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                  className="w-full rounded-xl bg-[#F4F8FF] border border-[#D0DFF5] px-4 py-3 text-sm text-[#071A3C] focus:outline-none focus:border-[#084BAD]"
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
              <div className="flex items-center gap-2 text-xs text-[#35507D]">
                <ShieldCheck className="w-4 h-4 text-[#084BAD]" />
                <span>Vos informations restent confidentielles.</span>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF6B00] hover:bg-[#E65F00] text-white text-sm font-bold shadow-[0_6px_18px_-4px_rgba(255,107,0,0.45)] transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Envoyer ma candidature</span>
              </button>
            </div>
          </form>

          <div className="mt-6 pt-5 border-t border-[#E8F0FE] flex flex-wrap items-center justify-between gap-3 text-xs text-[#35507D]">
            <span className="flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-[#084BAD]" />
              Besoin d&apos;une réponse immédiate ?
            </span>
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#084BAD] font-bold hover:underline"
            >
              Écrire sur WhatsApp ({COMPANY_INFO.phoneDisplay})
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
