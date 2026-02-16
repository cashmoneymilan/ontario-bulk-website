import type { Metadata } from "next";
import { EmergencyLayout } from "@/components/sections/ServiceLayouts";

export const metadata: Metadata = {
  title: "Snow Removal Services | Ontario Bulk",
  description:
    "Professional commercial snow removal, salting, and de-icing services. 24/7 emergency response to keep your property safe and accessible.",
};

export default function SnowRemovalPage() {
  return (
    <EmergencyLayout
      title="Snow Removal"
      subtitle="Winter Maintenance Services"
      description="Our skilled crews are equipped to handle shoveling, salting, and comprehensive snow clearing, ensuring commercial properties remain safe and accessible throughout the coldest months. We provide reliable 24/7 emergency response when winter weather strikes."
      heroImage="https://images.unsplash.com/photo-1516912481808-3406841bd33c?q=80&w=2070"
      features={[
        {
          title: "24/7 Emergency Response",
          description:
            "Round-the-clock availability ensures your property is cleared whenever snow falls, day or night.",
        },
        {
          title: "Commercial Expertise",
          description:
            "Specialized in large commercial properties, parking lots, and industrial facilities.",
        },
        {
          title: "Salting & De-icing",
          description:
            "Preventive and reactive treatment to maintain safe walking and driving surfaces.",
        },
        {
          title: "Sidewalk Clearing",
          description:
            "Complete pedestrian pathway maintenance including hand-shoveling and treatment.",
        },
        {
          title: "Snow Relocation",
          description:
            "When accumulation exceeds capacity, we haul snow off-site for proper disposal.",
        },
        {
          title: "Seasonal Contracts",
          description:
            "Predictable pricing with seasonal contracts for worry-free winter property management.",
        },
      ]}
      capabilities={[
        "Parking lot clearing",
        "Sidewalk maintenance",
        "Loading dock access",
        "Emergency response",
        "Salt application",
        "Sand spreading",
        "De-icing treatment",
        "Snow hauling",
        "Pile management",
        "Ice control",
        "24/7 service",
        "Multi-property service",
      ]}
      applications={[
        {
          title: "Commercial Properties",
          items: [
            "Shopping centers",
            "Office complexes",
            "Hotels & hospitality",
            "Medical facilities",
          ],
        },
        {
          title: "Industrial Sites",
          items: [
            "Manufacturing plants",
            "Warehouses",
            "Distribution centers",
            "Loading areas",
          ],
        },
        {
          title: "Municipal & Institutional",
          items: [
            "Schools & universities",
            "Government buildings",
            "Places of worship",
            "Community centers",
          ],
        },
      ]}
    />
  );
}
