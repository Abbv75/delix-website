import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Devenir Livreur ou Commerçant Partenaire",
  description:
    "Rejoignez la flotte Delix Livreur (Moto Taxi, coursier colis, livraison repas) ou vendez vos produits sur la super-app Delix à Bamako.",
  alternates: { canonical: "/partenaires" },
};

export default function PartenairesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
