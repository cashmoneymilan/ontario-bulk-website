import type { Metadata } from "next";
import { AboutHero } from "./AboutHero";
import { ValuesSection } from "./ValuesSection";
import { TimelineSection } from "./TimelineSection";
import { CTASection } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "About Us | Ontario Bulk",
  description:
    "Learn about Ontario Bulk's 25+ years of excellence in bulk transportation. Our commitment to safety, reliability, and customer satisfaction sets us apart.",
};

export default function AboutPage() {
  return (
    <div className="font-instrument">
      <AboutHero />
      <ValuesSection />
      <TimelineSection />
      <CTASection />
      <div className="font-label">Font: Instrument Sans</div>
    </div>
  );
}
