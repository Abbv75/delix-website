import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Delix — Super-App Bamako",
    short_name: "Delix",
    description:
      "Moto Taxi, Restaurants, Supermarchés, Coursier Colis, Pharmacies et Boutiques à Bamako.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F8FF",
    theme_color: "#084BAD",
    icons: [
      {
        src: "/images/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
