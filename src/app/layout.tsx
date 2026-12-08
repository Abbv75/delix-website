import type { Metadata } from "next";
import { Toaster } from "sonner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Delix — Super-App Moto Taxi & Livraison Multi-Services à Bamako",
  description:
    "Commandez un Moto Taxi, faites-vous livrer vos repas, courses de supermarché, colis, produits de pharmacie et boutiques à Bamako avec Delix.",
  icons: {
    icon: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0B1121] text-[#F8FAFC] selection:bg-[#0F6BE9] selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster richColors position="bottom-right" theme="dark" />
      </body>
    </html>
  );
}
