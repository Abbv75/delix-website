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
  Building2,
  Bike,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/delix-data";
import { DotGrid } from "@/components/reactbits/DotGrid";

type ContactTab = "client" | "livreur" | "entreprise";

export default function ContactPage() {
  const [tab, setTab] = useState<ContactTab>("client");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      toast.error("Merci de remplir tous les champs.");
      return;
    }
    toast.success("Message envoyé à l'équipe Delix !", {
      description:
        "Nous traitons votre demande et vous répondons très rapidement.",
    });
    setName("");
    setContact("");
    setMessage("");
  };

  return (
    <div className="relative pt-28 pb-24 delix-light-canopy min-h-screen overflow-hidden">
      <DotGrid baseColor="rgba(8, 75, 173, 0.12)" gap={32} />
      <div className="section-container relative z-10 space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-[#071A3C]">
            Parlons de votre besoin
          </h1>
          <p className="text-[#35507D] text-sm sm:text-base font-medium">
            Support client, candidature livreur ou partenariat commercial à
            Bamako : notre équipe {COMPANY_INFO.company} vous écoute.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          {/* Direct Coordinates */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl bg-white border border-[#D0DFF5] p-6 space-y-5 shadow-[0_12px_36px_-16px_rgba(8,75,173,0.1)]">
              <h2 className="font-heading text-xl font-extrabold text-[#071A3C]">
                Coordonnées {COMPANY_INFO.brand}
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E8F0FE] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#084BAD]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#35507D]">Téléphone / WhatsApp</p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="font-bold text-[#071A3C] hover:text-[#FF6B00] transition-colors"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E8F0FE] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#084BAD]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#35507D]">Email officiel</p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-bold text-[#071A3C] hover:text-[#084BAD] transition-colors break-all"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E8F0FE] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#FF6B00]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#35507D]">Zone d&apos;opération</p>
                    <p className="font-bold text-[#071A3C]">{COMPANY_INFO.city}</p>
                  </div>
                </div>
              </div>

              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#084BAD] hover:bg-[#0F6BE9] text-white text-sm font-bold transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Ouvrir WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Multi-tab Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#D0DFF5] p-6 sm:p-8 space-y-6 shadow-[0_12px_36px_-16px_rgba(8,75,173,0.1)]">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setTab("client")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  tab === "client"
                    ? "bg-[#084BAD] text-white"
                    : "bg-[#F4F8FF] text-[#35507D] border border-[#D0DFF5]"
                }`}
              >
                <Headphones className="w-3.5 h-3.5" />
                Support Client
              </button>
              <button
                type="button"
                onClick={() => setTab("livreur")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  tab === "livreur"
                    ? "bg-[#084BAD] text-white"
                    : "bg-[#F4F8FF] text-[#35507D] border border-[#D0DFF5]"
                }`}
              >
                <Bike className="w-3.5 h-3.5" />
                Livreur
              </button>
              <button
                type="button"
                onClick={() => setTab("entreprise")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  tab === "entreprise"
                    ? "bg-[#084BAD] text-white"
                    : "bg-[#F4F8FF] text-[#35507D] border border-[#D0DFF5]"
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                Commerce / Entreprise
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#35507D] mb-1.5">
                  Nom complet ou Raison sociale
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Votre nom"
                  className="w-full rounded-xl bg-[#F4F8FF] border border-[#D0DFF5] px-4 py-3 text-sm text-[#071A3C] placeholder:text-[#7E96BF] focus:outline-none focus:border-[#084BAD]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#35507D] mb-1.5">
                  Téléphone ou Email
                </label>
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+223 ... ou email@exemple.com"
                  className="w-full rounded-xl bg-[#F4F8FF] border border-[#D0DFF5] px-4 py-3 text-sm text-[#071A3C] placeholder:text-[#7E96BF] focus:outline-none focus:border-[#084BAD]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#35507D] mb-1.5">
                  Votre message
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Décrivez votre demande..."
                  className="w-full rounded-xl bg-[#F4F8FF] border border-[#D0DFF5] px-4 py-3 text-sm text-[#071A3C] placeholder:text-[#7E96BF] focus:outline-none focus:border-[#084BAD]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#FF6B00] hover:bg-[#E65F00] text-white text-sm font-bold transition-colors shadow-[0_6px_18px_-4px_rgba(255,107,0,0.45)]"
              >
                <Send className="w-4 h-4" />
                <span>Envoyer le message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
