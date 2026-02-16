import type { Metadata } from "next";
import { FullWidthHeroLayout } from "@/components/sections/ServiceLayouts";

export const metadata: Metadata = {
  title: "Dry Bulk Transport | Ontario Bulk",
  description:
    "Versatile dry bulk transport for cement, aggregates, plastic pellets, feed, flour and more. Aluminum and steel barrel tankers.",
};

export default function DryBulkPage() {
  return (
    <FullWidthHeroLayout
      title="Dry Bulk Transport"
      subtitle="Pneumatic Tanker Services"
      description="Our versatile fleet of aluminum and steel barrel dry bulk tankers is adept at transporting a broad spectrum of materials—from essential construction supplies like cement to food-grade products such as plastic pellets, feed, corn, and flour. We ensure your dry bulk cargo arrives intact and contamination-free."
      heroImage="https://images.unsplash.com/photo-1616432043562-3671ea2e5242?q=80&w=2070"
      features={[
        {
          title: "Dual Tank Options",
          description:
            "Aluminum tanks for weight-sensitive loads and steel barrels for abrasive materials ensure optimal performance.",
        },
        {
          title: "Pneumatic Discharge",
          description:
            "High-capacity air systems enable efficient unloading into silos, hoppers, and storage facilities.",
        },
        {
          title: "Food-Grade Certified",
          description:
            "Dedicated tanks for food products meet all regulatory standards for safe transport of edible materials.",
        },
        {
          title: "Weather Protection",
          description:
            "Sealed systems protect moisture-sensitive products from humidity and contamination during transport.",
        },
        {
          title: "High Capacity",
          description:
            "Our tankers maximize payload while maintaining safe weight distribution and handling characteristics.",
        },
        {
          title: "Rapid Turnaround",
          description:
            "Efficient loading and unloading systems minimize wait times and keep your supply chain moving.",
        },
      ]}
      capabilities={[
        "Portland cement",
        "Fly ash",
        "Plastic pellets",
        "Animal feed",
        "Flour & grain",
        "Sand & silica",
        "Calcium carbonate",
        "Powdered chemicals",
        "Lime products",
        "Carbon black",
        "Minerals & aggregates",
        "Food ingredients",
      ]}
      applications={[
        {
          title: "Construction",
          items: [
            "Portland cement",
            "Fly ash additives",
            "Silica sand",
            "Calcium carbonate",
          ],
        },
        {
          title: "Plastics & Polymer",
          items: [
            "Resin pellets",
            "PVC compounds",
            "Recycled plastics",
            "Masterbatch materials",
          ],
        },
        {
          title: "Agriculture & Food",
          items: [
            "Animal feed",
            "Flour & grain",
            "Sugar products",
            "Food additives",
          ],
        },
      ]}
    />
  );
}
