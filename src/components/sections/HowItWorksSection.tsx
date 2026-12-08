import { Compass, Calculator, Radio, Wallet } from "lucide-react";

const STEPS = [
  {
    icon: Compass,
    title: "Choisissez le service",
    description:
      "Moto Taxi, Restaurant, Super Marché, Colis, Pharmacie ou Boutique directement depuis l'accueil.",
    accent: "text-[#38BDF8]",
  },
  {
    icon: Calculator,
    title: "Prix garanti en FCFA",
    description:
      "Consultez le tarif exact, le délai estimé et les frais de livraison avant toute validation.",
    accent: "text-[#FF7A00]",
  },
  {
    icon: Radio,
    title: "Suivez en temps réel",
    description:
      "Suivez la préparation de votre commande ou l'approche du conducteur en direct sur la carte.",
    accent: "text-[#10B981]",
  },
  {
    icon: Wallet,
    title: "Payez simplement",
    description:
      "Réglez en espèces à la livraison ou via votre portefeuille Delix avec reçu instantané.",
    accent: "text-white",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-24 bg-[#080E1C]">
      <div className="section-container">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white max-w-xl mb-14 text-balance">
          De la demande à la livraison, sans friction.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/10 pt-10">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="space-y-4">
                <Icon className={`w-6 h-6 ${step.accent}`} />
                <h3 className="font-heading text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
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
