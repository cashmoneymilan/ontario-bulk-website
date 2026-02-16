import type { Metadata } from "next";
import { SolidHeroLayout } from "@/components/sections/ServiceLayouts";

export const metadata: Metadata = {
  title: "Dump Truck Services | Ontario Bulk",
  description:
    "Comprehensive dump truck fleet for hauling by load, hour, or ton. Clean fill, aggregates, contaminated soil, and C&D waste management.",
};

export default function DumpTruckPage() {
  return (
    <SolidHeroLayout
      title="Dump Truck Services"
      subtitle="Hauling & Disposal Services"
      description="With a comprehensive fleet of dump trucks and pony pups, we fulfill hauling needs efficiently, offering services by the load, hour, or ton. Our expertise covers a wide spectrum of materials, ranging from clean fill used in construction projects to the responsible disposal of contaminated soil and C&D waste."
      heroImage="https://images.unsplash.com/photo-1590496793929-36417d3117de?q=80&w=2070"
      features={[
        {
          title: "Flexible Pricing",
          description:
            "Choose the pricing model that works best for your project: by load, hourly rates, or per-ton pricing.",
        },
        {
          title: "Diverse Fleet",
          description:
            "From standard dumps to pony pup configurations, we have the right equipment for your specific needs.",
        },
        {
          title: "Licensed Disposal",
          description:
            "Proper permits and certifications for responsible handling and disposal of regulated materials.",
        },
        {
          title: "Project Coordination",
          description:
            "Dedicated dispatchers coordinate multi-truck projects for maximum efficiency.",
        },
        {
          title: "Quick Response",
          description:
            "Rapid deployment for time-sensitive projects and emergency material removal.",
        },
        {
          title: "GPS Tracking",
          description:
            "Real-time fleet visibility ensures accountability and efficient routing.",
        },
      ]}
      capabilities={[
        "Clean fill",
        "Topsoil",
        "Gravel & stone",
        "Sand",
        "Asphalt millings",
        "Contaminated soil",
        "C&D waste",
        "Demolition debris",
        "Excavation spoils",
        "Snow hauling",
        "Aggregate delivery",
        "Material spreading",
      ]}
      applications={[
        {
          title: "Site Development",
          items: [
            "Excavation removal",
            "Fill delivery",
            "Grading support",
            "Foundation prep",
          ],
        },
        {
          title: "Environmental",
          items: [
            "Contaminated soil removal",
            "Licensed disposal",
            "Site remediation",
            "Compliance documentation",
          ],
        },
        {
          title: "Construction",
          items: [
            "Material delivery",
            "Debris removal",
            "Aggregate hauling",
            "Road base materials",
          ],
        },
      ]}
    />
  );
}
