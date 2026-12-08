import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO, DELIX_MODULES } from "@/lib/delix-data";

export function Footer() {
  return (
    <footer className="bg-[#062256] text-blue-100 pt-16 pb-10 border-t border-[#084BAD]">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#0F6BE9] p-1.5 flex items-center justify-center">
                <img
                  src="/images/logo.png"
                  alt="Delix"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-heading font-extrabold text-xl text-white">
                Delix
              </span>
            </Link>
            <p className="text-sm text-blue-200 leading-relaxed">
              La super-app malienne qui réunit Moto Taxi, Restaurants, Supermarchés,
              Coursier Colis, Pharmacies et Boutiques à Bamako.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services & Simulateur
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-white transition-colors">
                  Technologie
                </Link>
              </li>
              <li>
                <Link href="/partenaires" className="hover:text-white transition-colors">
                  Livreurs & Commerçants
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Support
                </Link>
              </li>
              <li>
                <Link href="/politiques" className="hover:text-white transition-colors">
                  CGU & Confidentialité
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: 6 Verticales */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Nos 6 Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {DELIX_MODULES.map((mod) => (
                <li key={mod.id}>
                  <Link
                    href={`/services#${mod.id}`}
                    className="hover:text-white transition-colors flex items-center justify-between group"
                  >
                    <span>{mod.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#FF6B00] transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Contact Direct
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.city}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-blue-300 shrink-0" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="hover:text-white transition-colors font-medium"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-300 shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
            <div className="pt-2">
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#084BAD] hover:bg-[#0F6BE9] text-white text-xs font-bold transition-colors"
              >
                WhatsApp Support
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200/80">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.brand} — Développé par{" "}
            <span className="text-white font-semibold">{COMPANY_INFO.company}</span>. Tous droits réservés.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/politiques" className="hover:text-white transition-colors">
              Mentions Légales
            </Link>
            <Link href="/politiques#confidentialite" className="hover:text-white transition-colors">
              Confidentialité
            </Link>
            <Link href="/politiques#cgu" className="hover:text-white transition-colors">
              CGU
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
