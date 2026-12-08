"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Headphones,
  Bike,
  Building2,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/delix-data";

type ContactTopic = "support" | "livreur" | "entreprise";

export default function ContactPage() {
  const [topic, setTopic] = useState<ContactTopic>("support");
  const [name, setName] = useState("");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !emailOrPhone.trim() || !message.trim()) {
      toast.error("Veuillez remplir tous les champs requis.");
      return;
    }
    toast.success("Message envoyé à l'équipe Delix !", {
      description:
        "Nous vous répondrons dans les plus brefs délais par téléphone, WhatsApp ou email.",
    });
    setName("");
    setEmailOrPhone("");
    setMessage("");
  };

  return (
    <div className="pt-28 pb-24">
      <section className="section-container text-center max-w-3xl mx-auto mb-14 space-y-4">
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#0F6BE9]/15 border border-[#0F6BE9]/30 text-[#7BB3FF] text-xs font-bold uppercase tracking-wider">
          Contact & Support
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white tracking-tight">
          Parlons de votre besoin sur{" "}
          <span className="text-[#FF8C24]">Delix</span>
        </h1>
        <p className="text-[#A9B7D0] text-base sm:text-lg">
          Support client, candidature livreur ou partenariat commercial à
          Bamako : notre équipe {COMPANY_INFO.company} est à votre écoute.
        </p>
      </section>

      <section className="section-container grid lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
        {/* Left Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl bg-[#131B30] border border-[#2B3759] p-6 space-y-5">
            <h2 className="font-heading text-xl font-bold text-white">
              Coordonnées Directes
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0F6BE9]/15 border border-[#0F6BE9]/30 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#38BDF8]" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Téléphone & WhatsApp</p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-bold text-white hover:text-[#FF8C24] transition-colors"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FF7A00]/15 border border-[#FF7A00]/30 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#FF8C24]" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Email Officiel</p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-bold text-white hover:text-[#38BDF8] transition-colors break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#059669]/15 border border-[#059669]/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#34D399]" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Siège & Opérations</p>
                  <p className="font-bold text-white">
                    {COMPANY_INFO.company} — {COMPANY_INFO.city}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Discuter sur WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right Multi-tab Contact Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setTopic("support")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                  topic === "support"
                    ? "bg-[#0F6BE9] text-white"
                    : "bg-[#0B1121] text-slate-300 border border-[#2B3759]"
                }`}
              >
                <Headphones className="w-3.5 h-3.5" />
                Support Client
              </button>
              <button
                type="button"
                onClick={() => setTopic("livreur")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                  topic === "livreur"
                    ? "bg-[#FF7A00] text-white"
                    : "bg-[#0B1121] text-slate-300 border border-[#2B3759]"
                }`}
              >
                <Bike className="w-3.5 h-3.5" />
                Candidature Livreur
              </button>
              <button
                type="button"
                onClick={() => setTopic("entreprise")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                  topic === "entreprise"
                    ? "bg-[#059669] text-white"
                    : "bg-[#0B1121] text-slate-300 border border-[#2B3759]"
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                Commerce & Entreprise
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom"
                    className="w-full rounded-xl bg-[#0B1121] border border-[#2B3759] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#0F6BE9]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Téléphone ou Email *
                  </label>
                  <input
                    type="text"
                    required
                    value={emailOrPhone}
                    onChange={(e) => setEmailOrPhone(e.target.value)}
                    placeholder="+223 ... ou email@..."
                    className="w-full rounded-xl bg-[#0B1121] border border-[#2B3759] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#0F6BE9]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Votre message *
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    topic === "support"
                      ? "Précisez votre question ou votre numéro de commande..."
                      : topic === "livreur"
                      ? "Indiquez votre quartier, votre moto et votre disponibilité..."
                      : "Présentez votre restaurant, pharmacie, boutique ou besoin entreprise..."
                  }
                  className="w-full rounded-xl bg-[#0B1121] border border-[#2B3759] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#0F6BE9]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0F6BE9] to-[#084BAD] hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition-opacity"
              >
                <Send className="w-4 h-4" />
                <span>Envoyer le message</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
