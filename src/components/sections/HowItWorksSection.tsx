import { Compass, Calculator, Radio, Wallet } from "lucide-react";

const STEPS = [
  {
    icon: Compass,
    title: "Choisissez le service",
    description:
      "Moto Taxi, Restaurant, Super Marché, Colis, Pharmacie ou Boutique directement depuis l'accueil.",
    accent: "text-[#084BAD]",
  },
  {
    icon: Calculator,
    title: "Prix garanti en FCFA",
    description:
      "Consultez le tarif exact, le délai estimé et les frais de livraison avant toute validation.",
    accent: "text-[#FF6B00]",
  },
  {
    icon: Radio,
    title: "Suivez en temps réel",
    description:
      "Suivez la préparation de votre commande ou l'approche du conducteur en direct sur la carte.",
    accent: "text-[#084BAD]",
  },
  {
    icon: Wallet,
    title: "Payez simplement",
    description:
      "Réglez en espèces à la livraison ou via votre portefeuille Delix avec reçu instantané.",
    accent: "text-[#084BAD]",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-24 bg-white">
      <div className="section-container">
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#071A3C] max-w-xl mb-14 text-balance">
          De la demande à la livraison, sans friction.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#D0DFF5] pt-10">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="space-y-4">
                <Icon className={`w-6 h-6 ${step.accent}`} />
                <h3 className="font-heading text-lg font-extrabold text-[#071A3C]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#35507D] leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
