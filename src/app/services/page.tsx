import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services | Ontario Bulk",
  description:
    "Comprehensive bulk transport solutions including liquid bulk, dry bulk, dump truck services, and snow removal. Serving Ontario's diverse industries.",
};

const services = [
  {
    title: "Liquid Bulk Transport",
    description:
      "Our liquid tankers are highly specialized for efficiently transporting a wide variety of bulk liquids, handling everything from sensitive food-grade items like sugars and oils to high-temperature substances such as asphalt and chemicals.",
    features: [
      "Food-grade certified tanks",
      "Temperature-controlled transport",
      "Chemical-compatible materials",
      "Heated tanker capabilities",
      "FDA/CFIA compliant",
    ],
    href: "/services/liquid-bulk",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200",
  },
  {
    title: "Dry Bulk Transport",
    description:
      "Our versatile fleet of aluminum and steel barrel dry bulk tankers is adept at transporting a broad spectrum of materials—from essential construction supplies like cement to food-grade products such as plastic pellets, feed, corn, and flour.",
    features: [
      "Aluminum & steel barrels",
      "Pneumatic discharge systems",
      "Food-grade certified",
      "Construction materials",
      "Weather-protected cargo",
    ],
    href: "/services/dry-bulk",
    image: "https://images.unsplash.com/photo-1616432043562-3671ea2e5242?q=80&w=1200",
  },
  {
    title: "Dump Truck Services",
    description:
      "With a comprehensive fleet of dump trucks and pony pups, we fulfill hauling needs efficiently, offering services by the load, hour, or ton. Our expertise covers everything from clean fill to responsible disposal of contaminated soil and C&D waste.",
    features: [
      "Flexible pricing options",
      "Clean fill & aggregates",
      "Contaminated soil disposal",
      "C&D waste management",
      "Pony pup configurations",
    ],
    href: "/services/dump-truck",
    image: "https://images.unsplash.com/photo-1590496793929-36417d3117de?q=80&w=1200",
  },
  {
    title: "Snow Removal",
    description:
      "Our skilled crews are equipped to handle shoveling, salting, and comprehensive snow clearing, ensuring commercial properties remain safe and accessible throughout the coldest months.",
    features: [
      "24/7 emergency response",
      "Commercial properties",
      "Salting & de-icing",
      "Sidewalk clearing",
      "Parking lot maintenance",
    ],
    href: "/services/snow-removal",
    image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?q=80&w=1200",
  },
];

export default function ServicesPage() {
  return (
    <div className="font-afacad">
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
            <h1 className="heading-display text-white mb-6">
              Comprehensive Bulk Transport Solutions
            </h1>
            <p className="text-xl text-gray-300">
              From liquid chemicals to construction aggregates, our specialized
              fleet handles it all with precision, safety, and reliability.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="section bg-white">
        <div className="container">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.href}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div
                  className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <div
                      className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-700"
                      style={{ backgroundImage: `url(${service.image})` }}
                    />
                  </div>
                  {/* Decorative */}
                  <div
                    className={`absolute -bottom-6 ${
                      index % 2 === 1 ? "-left-6" : "-right-6"
                    } w-48 h-48 bg-red-600/10 -z-10`}
                  />
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h2 className="heading-section text-black mb-4">
                    {service.title}
                  </h2>
                  <p className="text-large text-gray-600 mb-8">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-gray-700"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link href={service.href} className="btn btn-primary">
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="font-label">Font: Afacad</div>
    </div>
  );
}
