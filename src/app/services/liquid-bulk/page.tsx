import type { Metadata } from "next";
import { SplitHeroLayout } from "@/components/sections/ServiceLayouts";

export const metadata: Metadata = {
  title: "Liquid Bulk Transport | Ontario Bulk",
  description:
    "Specialized liquid bulk transport services for food-grade liquids, chemicals, and high-temperature substances. FDA/CFIA certified tankers.",
};

export default function LiquidBulkPage() {
  return (
    <SplitHeroLayout
      title="Liquid Bulk Transport"
      subtitle="Specialized Tanker Services"
      description="Our liquid tankers are highly specialized for efficiently transporting a wide variety of bulk liquids, handling everything from sensitive food-grade items like sugars and oils to high-temperature substances such as asphalt and chemicals. Our innovative design emphasizes stability, ensuring the safety of both cargo and crew throughout transportation."
      heroImage="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070"
      features={[
        {
          title: "Food-Grade Certified",
          description:
            "Our tanks meet FDA and CFIA standards for safe transport of edible products including sugars, oils, and dairy ingredients.",
        },
        {
          title: "Temperature Control",
          description:
            "Heated tankers maintain precise temperatures for products that require warmth, from liquid asphalt to chocolate.",
        },
        {
          title: "Chemical Compatible",
          description:
            "Specialized materials and coatings ensure safe transport of industrial chemicals without contamination.",
        },
        {
          title: "Stability Design",
          description:
            "Internal baffles and advanced suspension systems prevent cargo surge and ensure safe highway transport.",
        },
        {
          title: "Clean & Sanitized",
          description:
            "Rigorous cleaning protocols between loads prevent cross-contamination and maintain product purity.",
        },
        {
          title: "Real-Time Tracking",
          description:
            "GPS monitoring and temperature logging provide complete visibility throughout the transport journey.",
        },
      ]}
      capabilities={[
        "Food-grade liquids",
        "Industrial chemicals",
        "Liquid asphalt",
        "Cooking oils",
        "Liquid sugars",
        "Dairy products",
        "Petroleum products",
        "Heated transport",
        "Insulated tanks",
        "Stainless steel tanks",
        "Pneumatic discharge",
        "Gravity discharge",
      ]}
      applications={[
        {
          title: "Food & Beverage",
          items: [
            "Liquid sugar & glucose",
            "Cooking oils & fats",
            "Milk & dairy products",
            "Fruit juices & concentrates",
          ],
        },
        {
          title: "Chemical Industry",
          items: [
            "Industrial solvents",
            "Liquid polymers",
            "Cleaning compounds",
            "Agricultural chemicals",
          ],
        },
        {
          title: "Construction",
          items: [
            "Liquid asphalt",
            "Emulsions",
            "Adhesives",
            "Sealants",
          ],
        },
      ]}
    />
  );
}
