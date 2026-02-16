"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "../ui/ScrollReveal";

const industries = [
  {
    title: "Food & Beverage",
    description: "FDA-compliant transport for sugars, oils, flour, and food-grade ingredients.",
    id: "food-beverage",
  },
  {
    title: "Construction",
    description: "Reliable delivery of cement, aggregates, and construction materials.",
    id: "construction",
  },
  {
    title: "Chemical",
    description: "Safe handling and transport of industrial chemicals and compounds.",
    id: "chemical",
  },
  {
    title: "Polymer",
    description: "Specialized transport for plastic pellets and polymer materials.",
    id: "polymer",
  },
  {
    title: "Fuel",
    description: "Secure transport of petroleum products and fuel additives.",
    id: "fuel",
  },
  {
    title: "Aggregates",
    description: "Efficient hauling of sand, gravel, and earth materials.",
    id: "aggregates",
  },
];

export function IndustriesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="section bg-white relative">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-12 h-[2px] bg-red-600" />
              <span className="text-sm font-medium uppercase tracking-widest text-gray-500">
                Industries We Serve
              </span>
              <span className="w-12 h-[2px] bg-red-600" />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="heading-section text-black mb-6">
              Trusted Across Sectors
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-large text-gray-500">
              From food manufacturing to heavy construction, we provide tailored logistics
              solutions for diverse industry requirements.
            </p>
          </ScrollReveal>
        </div>

        {/* Industries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              <Link
                href={`/industries#${industry.id}`}
                className="group block p-8 bg-gray-50 border border-gray-100 hover:bg-black hover:border-black transition-all duration-500"
              >
                {/* Content */}
                <h3 className="heading-card text-black group-hover:text-white mb-3 transition-colors">
                  {industry.title}
                </h3>
                <p className="text-gray-500 group-hover:text-gray-400 mb-6 transition-colors">
                  {industry.description}
                </p>

                {/* Arrow */}
                <div className="flex items-center gap-2 text-black group-hover:text-red-500 font-medium transition-colors">
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal className="mt-12 text-center">
          <Link href="/industries" className="btn btn-expand inline-flex">
            Explore All Industries
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
