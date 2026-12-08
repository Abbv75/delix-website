"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/features", label: "Technologie" },
  { href: "/partenaires", label: "Partenaires" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-[#D0DFF5] py-3 shadow-[0_4px_24px_-8px_rgba(8,75,173,0.12)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="section-container flex items-center justify-between gap-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-9 h-9 rounded-lg bg-[#084BAD] p-1.5 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            <img
              src="/images/logo.png"
              alt="Logo Delix"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-heading font-extrabold text-xl tracking-tight text-[#071A3C]">
            Delix
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  active
                    ? "text-[#084BAD] bg-[#E8F0FE]"
                    : "text-[#35507D] hover:text-[#084BAD] hover:bg-[#E8F0FE]/60"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA - Surgical Orange */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <Link
            href="/#telecharger"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B00] hover:bg-[#E65F00] active:translate-y-px text-white text-sm font-bold transition-all shadow-[0_6px_18px_-4px_rgba(255,107,0,0.45)]"
          >
            <span>Télécharger</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
          className="md:hidden p-2 rounded-lg bg-white border border-[#D0DFF5] text-[#071A3C]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-3 mx-4 rounded-2xl bg-white border border-[#D0DFF5] p-4 space-y-1 shadow-xl">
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
                className={`block px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#E8F0FE] text-[#084BAD]"
                    : "text-[#35507D] hover:bg-[#F4F8FF] hover:text-[#071A3C]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-3 mt-2 border-t border-[#D0DFF5]">
            <Link
              href="/#telecharger"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#FF6B00] text-white text-sm font-bold"
            >
              <span>Télécharger l&apos;application</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
