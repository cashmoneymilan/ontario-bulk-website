import { Hero } from "@/components/sections/Hero";
import { ServicesSection } from "@/components/sections/Services";
import { StatsSection } from "@/components/sections/Stats";
import { IndustriesSection } from "@/components/sections/Industries";
import { AboutPreviewSection } from "@/components/sections/AboutPreview";
import { CTASection } from "@/components/sections/CTA";

export default function HomePage() {
  return (
    <div className="font-geist">
      <Hero />
      <ServicesSection />
      <StatsSection />
      <AboutPreviewSection />
      <IndustriesSection />
      <CTASection />
      <div className="font-label">Font: Geist</div>
    </div>
  );
}
