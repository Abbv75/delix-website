"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download, Sparkles } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/features", label: "Fonctionnalités" },
  { href: "/partenaires", label: "Partenaires" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#061538]/90 backdrop-blur-xl border-b border-blue-500/20 shadow-lg shadow-black/30 py-3"
          : "bg-transparent py-4"
      }`}
    >
      <div className="section-container flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#084BAD] to-[#0F6BE9] p-1.5 shadow-md shadow-blue-500/25 border border-blue-400/30 flex items-center justify-center">
            <img
              src="/images/logo.png"
              alt="Logo Delix"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-xl tracking-tight text-white leading-none">
              Delix
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[#FF8C24]">
              Super-App Bamako
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 bg-[#131B30]/75 backdrop-blur-md border border-[#2B3759] rounded-full px-2 py-1.5">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  active
                    ? "bg-[#0F6BE9] text-white shadow-sm shadow-blue-500/40"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/partenaires"
            className="text-xs font-semibold text-slate-300 hover:text-[#FF8C24] transition-colors flex items-center gap-1.5 px-3 py-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF7A00]" />
            <span>Devenir Livreur</span>
          </Link>
          <Link
            href="/#telecharger"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FF7A00] to-[#FF5500] hover:from-[#FF8C24] hover:to-[#FF7A00] text-white text-sm font-bold shadow-lg shadow-orange-600/25 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Télécharger</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Ouvrir le menu"
          className="md:hidden p-2.5 rounded-xl bg-[#1A233B] border border-[#2B3759] text-slate-200 hover:text-white"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-2 mx-4 rounded-2xl glass-panel p-4 space-y-2 shadow-2xl">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#0F6BE9] text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-[#2B3759]">
            <Link
              href="/#telecharger"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#FF7A00] to-[#FF5500] text-white text-sm font-bold"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger l&apos;application</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
