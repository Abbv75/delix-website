import { HeroSection } from "@/components/sections/HeroSection";
import { ModulesGridSection } from "@/components/sections/ModulesGridSection";
import { InteractiveShowcaseSection } from "@/components/sections/InteractiveShowcaseSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { PartnersAndFaqSection } from "@/components/sections/PartnersAndFaqSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ModulesGridSection />
      <InteractiveShowcaseSection />
      <HowItWorksSection />
      <PartnersAndFaqSection />
    </>
  );
}
