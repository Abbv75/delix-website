import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Support Client Bamako",
  description:
    "Contactez l'équipe Delix / ecoBoosterLink à Bamako par téléphone, WhatsApp (+223 74 04 33 39) ou formulaire pour le support client, livreurs et entreprises.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
