export interface DelixModule {
  id: "rental" | "food" | "grocery" | "parcel" | "pharmacy" | "ecommerce";
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  iconImage: string;
  bannerImage: string;
  accentColor: string;
  badgeText: string;
  highlights: string[];
  eta: string;
}

export const DELIX_MODULES: DelixModule[] = [
  {
    id: "rental",
    name: "Moto Taxi",
    shortName: "Moto Taxi",
    tagline: "Où allez-vous ? Zéro embouteillage.",
    description:
      "Déplacez-vous rapidement partout à Bamako avec des conducteurs vérifiés, un tarif garanti affiché avant le départ et un suivi GPS en temps réel.",
    iconImage: "/images/modules/moto-taxi.png",
    bannerImage: "/images/banners/taxi.jpg",
    accentColor: "#FF7A00",
    badgeText: "Mobilité Urbaine",
    highlights: [
      "Saisie instantanée départ & destination",
      "Adresses récentes & favorites enregistrées",
      "Tarif transparent en FCFA sans négociation",
    ],
    eta: "3 - 6 min",
  },
  {
    id: "food",
    name: "Restaurant",
    shortName: "Restaurant",
    tagline: "Vos plats préférés livrés chauds.",
    description:
      "Commandez auprès des meilleurs restaurants, maquis, fast-foods et pâtisseries de Bamako. Suivez la préparation et l'arrivée du livreur étape par étape.",
    iconImage: "/images/modules/food.png",
    bannerImage: "/images/banners/restaurant-burger.jpg",
    accentColor: "#EA580C",
    badgeText: "Restauration",
    highlights: [
      "Menus complets, suppléments & combos",
      "Suivi de commande en direct",
      "Paiement à la livraison ou portefeuille",
    ],
    eta: "25 - 40 min",
  },
  {
    id: "grocery",
    name: "Super Marché",
    shortName: "Super Marché",
    tagline: "Vos courses du quotidien à domicile.",
    description:
      "Fruits, légumes, produits laitiers, boissons et produits ménagers livrés directement chez vous sans quitter votre maison ou votre bureau.",
    iconImage: "/images/modules/grocery.png",
    bannerImage: "/images/banners/grocery.jpg",
    accentColor: "#059669",
    badgeText: "Alimentation",
    highlights: [
      "Catalogue par rayons & catégories",
      "Produits frais sélectionnés en magasin",
      "Créneaux de livraison flexibles",
    ],
    eta: "30 - 50 min",
  },
  {
    id: "parcel",
    name: "Service Coursier / Colis",
    shortName: "Colis",
    tagline: "Expédiez vos plis et colis en toute sécurité.",
    description:
      "Documents urgents, paquets e-commerce ou effets personnels : un coursier Delix récupère votre colis et le remet en main propre avec preuve de livraison.",
    iconImage: "/images/modules/parcel.png",
    bannerImage: "/images/banners/parcel.jpg",
    accentColor: "#0F6BE9",
    badgeText: "Coursier Express",
    highlights: [
      "Catégories adaptées (Plis, Colis, Fragile)",
      "Suivi GPS expéditeur & destinataire",
      "Code de confirmation à la remise",
    ],
    eta: "20 - 45 min",
  },
  {
    id: "pharmacy",
    name: "Pharmacie",
    shortName: "Pharmacie",
    tagline: "Santé & parapharmacie en toute confiance.",
    description:
      "Commandez vos produits de santé, soins, hygiène et parapharmacie auprès de pharmacies partenaires agréées avec livraison discrète et rapide.",
    iconImage: "/images/modules/pharmacy.png",
    bannerImage: "/images/banners/pharmacy.jpg",
    accentColor: "#10B981",
    badgeText: "Santé & Soins",
    highlights: [
      "Pharmacies vérifiées par zone",
      "Envoi d'ordonnance ou sélection directe",
      "Traitement prioritaire des commandes",
    ],
    eta: "20 - 35 min",
  },
  {
    id: "ecommerce",
    name: "Boutique",
    shortName: "Boutique",
    tagline: "Électronique, mode et commerces locaux.",
    description:
      "Explorez les boutiques locales de Bamako (électronique, accessoires, maison, beauté) et faites-vous livrer le jour même.",
    iconImage: "/images/modules/shop.png",
    bannerImage: "/images/banners/restaurant-pizza.jpg",
    accentColor: "#38BDF8",
    badgeText: "Shopping Local",
    highlights: [
      "Multi-boutiques & filtres intelligents",
      "Panier dédié par module & magasin",
      "Promotions & coupons intégrés",
    ],
    eta: "35 - 60 min",
  },
];

export const BAMAKO_ZONES = [
  { id: "aci2000", name: "ACI 2000 (Place CAN)", zone: "Rive Gauche", lat: 12.6345, lng: -8.0275 },
  { id: "badalabougou", name: "Badalabougou (Colline)", zone: "Rive Droite", lat: 12.6175, lng: -7.9920 },
  { id: "hamdallaye", name: "Hamdallaye ACI", zone: "Rive Gauche", lat: 12.6425, lng: -8.0155 },
  { id: "hippodrome", name: "Hippodrome (Rue Princesse)", zone: "Rive Gauche", lat: 12.6560, lng: -7.9810 },
  { id: "marche", name: "Grand Marché / Centre-ville", zone: "Rive Gauche", lat: 12.6392, lng: -7.9965 },
  { id: "kalaban", name: "Kalaban Coura", zone: "Rive Droite", lat: 12.5960, lng: -8.0080 },
  { id: "yirimadio", name: "Yirimadio (Stade 26 Mars)", zone: "Rive Droite", lat: 12.6010, lng: -7.9260 },
  { id: "aeroport", name: "Aéroport Modibo Keïta (Sénou)", zone: "Périphérie Sud", lat: 12.5335, lng: -7.9499 },
];

export function estimateDelixPrice(
  serviceType: "moto" | "parcel" | "delivery",
  pickupId: string,
  dropoffId: string,
  weightTier: "standard" | "heavy" = "standard"
): { price: number; duration: string; distanceKm: string } {
  const pickup = BAMAKO_ZONES.find((z) => z.id === pickupId);
  const dropoff = BAMAKO_ZONES.find((z) => z.id === dropoffId);

  const sameZone = pickup?.zone === dropoff?.zone;
  const involvesAirport = pickupId === "aeroport" || dropoffId === "aeroport";
  const involvesYirimadio = pickupId === "yirimadio" || dropoffId === "yirimadio";

  let base = 500;
  let km = "4.2 km";
  let duration = "12 min";

  if (pickupId === dropoffId) {
    base = 500;
    km = "2.0 km";
    duration = "7 min";
  } else if (involvesAirport) {
    base = 2500;
    km = "16.5 km";
    duration = "28 min";
  } else if (involvesYirimadio) {
    base = 1500;
    km = "11.2 km";
    duration = "22 min";
  } else if (!sameZone) {
    base = 1000;
    km = "7.8 km";
    duration = "16 min";
  } else {
    base = 750;
    km = "4.8 km";
    duration = "12 min";
  }

  if (serviceType === "parcel") {
    base += 250;
    if (weightTier === "heavy") base += 500;
  } else if (serviceType === "delivery") {
    // Frais de livraison panier restaurant / supermarché / pharmacie
    base = Math.max(500, Math.round(base * 0.85 / 100) * 100);
  }

  return { price: base, duration, distanceKm: km };
}

export const COMPANY_INFO = {
  brand: "Delix",
  company: "ecoBoosterLink",
  city: "Bamako, Mali",
  phoneDisplay: "+223 74 04 33 39",
  phoneHref: "tel:+22374043339",
  whatsappHref: "https://wa.me/22374043339",
  email: "ecoboosterlink@gmail.com",
  backendDomain: "delixbackend.chauffy-mali.com",
  siteDomain: "delix.chauffy-mali.com",
};
