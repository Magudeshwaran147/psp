
import { AboutSection } from "@/sections/AboutSection";
import { CapabilitySection } from "@/sections/CapabilitySection";
import { ContactCTA } from "@/sections/ContactCTA";
import { HeroSection } from "@/sections/HeroSection";
import { IndustrySection } from "@/sections/IndustrySection";
import { InfrastructureSection } from "@/sections/InfrastructureSection";
import { ProductionSection } from "@/sections/ProductionSection";
import { ProcessSection } from "@/sections/ProcessSection";
import { ProductSection } from "@/sections/ProductSection";
import { QualitySection } from "@/sections/QualitySection";
import { StatsSection } from "@/sections/StatsSection";
import { WhyChooseSection } from "@/sections/WhyChooseSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductionSection />
      <AboutSection />
      <StatsSection />
      <ProductSection />
      <CapabilitySection />
      <ProcessSection />
      <IndustrySection />
      <InfrastructureSection />
      <QualitySection />
      <WhyChooseSection />
      <ContactCTA />
    </>
  );
}
