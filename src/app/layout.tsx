import type { Metadata } from "next";
import { Toaster } from "sonner";
import "@fontsource/bricolage-grotesque/600.css";
import "@fontsource/bricolage-grotesque/700.css";
import "@fontsource/bricolage-grotesque/800.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { COMPANY_INFO } from "@/lib/delix-data";
import "./globals.css";

const SITE_URL = "https://delix.chauffy-mali.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Delix — Super-App Moto Taxi & Livraison Multi-Services à Bamako",
    template: "%s | Delix Bamako",
  },
  description:
    "Commandez un Moto Taxi, faites-vous livrer vos repas, courses de supermarché, colis, produits de pharmacie et boutiques à Bamako avec Delix. Tarifs clairs en FCFA.",
  keywords: [
    "Delix",
    "Delix Bamako",
    "Moto Taxi Bamako",
    "Livraison repas Bamako",
    "Coursier colis Mali",
    "Supermarché livraison Bamako",
    "Pharmacie livraison Bamako",
    "Super-app Mali",
    "ecoBoosterLink",
  ],
  authors: [{ name: COMPANY_INFO.company, url: SITE_URL }],
  creator: COMPANY_INFO.company,
  publisher: COMPANY_INFO.company,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_ML",
    url: SITE_URL,
    siteName: "Delix",
    title: "Delix — Super-App Moto Taxi & Livraison Multi-Services à Bamako",
    description:
      "Moto Taxi, Restaurants, Supermarchés, Coursier Colis, Pharmacies et Boutiques dans une seule application à Bamako.",
    images: [
      {
        url: "/images/banners/taxi.jpg",
        width: 1200,
        height: 630,
        alt: "Delix — Mobilité & Livraison à Bamako",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Delix — Super-App Moto Taxi & Livraison à Bamako",
    description:
      "Déplacez-vous en Moto Taxi et recevez vos repas, courses, colis et produits de pharmacie à Bamako.",
    images: ["/images/banners/taxi.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Delix",
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo.png`,
      parentOrganization: {
        "@type": "Organization",
        name: COMPANY_INFO.company,
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+22374043339",
        contactType: "customer service",
        areaServed: "ML",
        availableLanguage: ["fr"],
      },
    },
    {
      "@type": "LocalBusiness",
      name: "Delix Bamako",
      image: `${SITE_URL}/images/banners/taxi.jpg`,
      url: SITE_URL,
      telephone: "+22374043339",
      email: COMPANY_INFO.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bamako",
        addressCountry: "ML",
      },
      areaServed: "Bamako, Mali",
      priceRange: "FCFA",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#F4F8FF] text-[#071A3C]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster richColors position="bottom-right" theme="light" />
      </body>
    </html>
  );
}
