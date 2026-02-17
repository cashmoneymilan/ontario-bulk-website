import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Industries We Serve | Ontario Bulk",
  description:
    "Specialized bulk transport solutions for food & beverage, construction, chemical, polymer, fuel, and aggregate industries across Ontario.",
};

const industries = [
  {
    id: "food-beverage",
    title: "Food & Beverage",
    description:
      "FDA and CFIA-compliant transport for the food industry, ensuring your ingredients arrive fresh, safe, and contamination-free.",
    longDescription:
      "The food and beverage industry demands the highest standards of cleanliness and safety. Our food-grade certified tankers and rigorous sanitation protocols ensure your ingredients maintain their integrity from pickup to delivery.",
    image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=1200",
    services: [
      "Liquid sugar transport",
      "Cooking oil delivery",
      "Dairy product hauling",
      "Flour & grain transport",
      "Food ingredient delivery",
      "Temperature-controlled transport",
    ],
    certifications: ["FDA Compliant", "CFIA Approved", "Food-Grade Certified", "HACCP Ready"],
  },
  {
    id: "construction",
    title: "Construction",
    description:
      "Reliable delivery of cement, aggregates, and construction materials to keep your projects on schedule.",
    longDescription:
      "Construction projects depend on timely material delivery. Our fleet of dry bulk tankers and dump trucks ensures your cement, aggregates, and other materials arrive when and where you need them.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200",
    services: [
      "Cement delivery",
      "Aggregate hauling",
      "Sand & gravel transport",
      "Fly ash delivery",
      "Ready-mix support",
      "Site material removal",
    ],
    certifications: ["DOT Compliant", "Safety Certified", "Bonded & Insured", "WSIB Covered"],
  },
  {
    id: "chemical",
    title: "Chemical",
    description:
      "Safe handling and transport of industrial chemicals with specialized equipment and trained operators.",
    longDescription:
      "Chemical transport requires specialized knowledge and equipment. Our trained drivers and chemically-compatible tankers ensure safe, compliant transport of industrial chemicals and compounds.",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=1200",
    services: [
      "Industrial solvents",
      "Liquid polymers",
      "Agricultural chemicals",
      "Cleaning compounds",
      "Specialty chemicals",
      "Hazmat transport",
    ],
    certifications: ["TDG Certified", "WHMIS Trained", "Hazmat Endorsed", "Emergency Response Ready"],
  },
  {
    id: "polymer",
    title: "Polymer",
    description:
      "Specialized transport for plastic pellets and polymer materials with contamination-free handling.",
    longDescription:
      "The polymer industry requires precise handling to prevent contamination and material degradation. Our dedicated equipment and protocols ensure your plastic materials arrive in perfect condition.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200",
    services: [
      "Resin pellet transport",
      "PVC compound delivery",
      "Masterbatch hauling",
      "Recycled plastic transport",
      "Compound delivery",
      "Specialty polymer logistics",
    ],
    certifications: ["Contamination-Free Protocol", "Dedicated Equipment", "Quality Assured", "ISO Compatible"],
  },
  {
    id: "fuel",
    title: "Fuel",
    description:
      "Secure transport of petroleum products and fuel additives with safety-first protocols.",
    longDescription:
      "Fuel transport demands the highest safety standards. Our specially-equipped tankers and trained operators ensure secure delivery of petroleum products and additives.",
    image: "https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?q=80&w=1200",
    services: [
      "Petroleum delivery",
      "Fuel additive transport",
      "Lubricant hauling",
      "Biofuel logistics",
      "Industrial fuel supply",
      "Emergency fuel delivery",
    ],
    certifications: ["TSSA Certified", "Fire Safety Trained", "Spill Response Ready", "DOT Compliant"],
  },
  {
    id: "aggregates",
    title: "Aggregates",
    description:
      "Efficient hauling of sand, gravel, and earth materials for construction and landscaping projects.",
    longDescription:
      "Aggregate materials form the foundation of construction projects. Our dump truck fleet provides efficient, reliable hauling for sand, gravel, crushed stone, and earth materials.",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=1200",
    services: [
      "Sand delivery",
      "Gravel hauling",
      "Crushed stone transport",
      "Topsoil delivery",
      "Fill material hauling",
      "Landscape aggregate supply",
    ],
    certifications: ["Weight Compliant", "DOT Certified", "Environmental Permit", "Safety Certified"],
  },
];

export default function IndustriesPage() {
  return (
    <div className="font-instrument-serif">
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center bg-black">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70" />

        <div className="container relative pt-32 pb-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-[2px] bg-red-600" />
              <span className="text-sm font-medium uppercase tracking-widest text-red-500">
                Industries We Serve
              </span>
            </div>
            <h1 className="heading-display text-white mb-6">
              Trusted Across Sectors
            </h1>
            <p className="text-xl text-gray-300">
              From food manufacturing to heavy construction, we provide tailored
              logistics solutions for diverse industry requirements with
              specialized equipment and expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section bg-white">
        <div className="container">
          <div className="space-y-32">
            {industries.map((industry, index) => (
              <div
                key={industry.id}
                id={industry.id}
                className="scroll-mt-32"
              >
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                  {/* Image */}
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="relative">
                      <div className="aspect-[4/3] overflow-hidden">
                        <div
                          className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-700"
                          style={{ backgroundImage: `url(${industry.image})` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <h2 className="heading-section text-black mb-4">
                      {industry.title}
                    </h2>
                    <p className="text-large text-gray-500 mb-6">
                      {industry.longDescription}
                    </p>

                    {/* Services */}
                    <div className="mb-8">
                      <h3 className="font-medium text-black mb-4">
                        Services for {industry.title}
                      </h3>
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {industry.services.map((service) => (
                          <li
                            key={service}
                            className="flex items-center gap-2 text-gray-600"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                            {service}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Certifications */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {industry.certifications.map((cert) => (
                        <span
                          key={cert}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-700 text-sm"
                        >
                          <Check className="w-3.5 h-3.5 text-green-600" />
                          {cert}
                        </span>
                      ))}
                    </div>

                    <Link href="/contact" className="btn btn-primary">
                      Discuss Your Needs
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-black relative overflow-hidden">
        <div className="absolute inset-0 noise pointer-events-none" />
        <div className="container relative text-center">
          <h2
            className="text-3xl md:text-4xl text-white mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Don&apos;t See Your Industry?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            We work with businesses across many sectors. Contact us to discuss
            your specific bulk transport requirements.
          </p>
          <Link
            href="/contact"
            className="btn btn-expand"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      <div className="font-label">Font: Instrument Serif</div>
    </div>
  );
}
