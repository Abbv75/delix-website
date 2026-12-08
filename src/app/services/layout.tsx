import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services & Simulateur de Tarif à Bamako",
  description:
    "Estimez le prix de votre trajet Moto Taxi, envoi de colis ou livraison de commande (Restaurant, Super Marché, Pharmacie, Boutique) en FCFA sur carte OpenStreetMap à Bamako.",
  alternates: { canonical: "/services" },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
