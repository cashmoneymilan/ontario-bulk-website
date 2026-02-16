"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Droplets, Container, Truck, Snowflake, ArrowRight } from "lucide-react";
import { ScrollReveal, StaggerReveal, StaggerItem } from "../ui/ScrollReveal";

const services = [
  {
    icon: Droplets,
    title: "Liquid Bulk Transport",
    description:
      "Highly specialized tankers for efficiently transporting a wide variety of bulk liquids—from sensitive food-grade items like sugars and oils to high-temperature substances such as asphalt and chemicals.",
    features: ["Food-grade certified", "Temperature controlled", "Chemical compatible"],
    href: "/services/liquid-bulk",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800",
  },
  {
    icon: Container,
    title: "Dry Bulk Transport",
    description:
      "Versatile fleet of aluminum and steel barrel dry bulk tankers adept at transporting a broad spectrum of materials—from essential construction supplies to food-grade products.",
    features: ["Cement & aggregates", "Plastic pellets", "Feed & flour"],
    href: "/services/dry-bulk",
    image: "https://images.unsplash.com/photo-1616432043562-3671ea2e5242?q=80&w=800",
  },
  {
    icon: Truck,
    title: "Dump Truck Services",
    description:
      "Comprehensive fleet of dump trucks and pony pups to fulfill hauling needs efficiently, offering services by the load, hour, or ton for construction and waste management.",
    features: ["Flexible pricing", "Clean fill & waste", "Construction materials"],
    href: "/services/dump-truck",
    image: "https://images.unsplash.com/photo-1590496793929-36417d3117de?q=80&w=800",
  },
  {
    icon: Snowflake,
    title: "Snow Removal",
    description:
      "Skilled crews equipped to handle shoveling, salting, and comprehensive snow clearing, ensuring commercial properties remain safe and accessible throughout winter.",
    features: ["24/7 availability", "Commercial properties", "Salt & de-icing"],
    href: "/services/snow-removal",
    image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?q=80&w=800",
  },
];

export function ServicesSection() {
  return (
    <section className="section bg-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-50" />

      <div className="container relative">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-[2px] bg-red-600" />
              <span className="text-sm font-medium uppercase tracking-widest text-gray-500">
                Our Services
              </span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="heading-section text-black mb-6">
              Comprehensive Bulk Transport Solutions
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-large text-gray-500">
              From liquid chemicals to construction aggregates, our specialized fleet
              handles it all with precision and care.
            </p>
          </ScrollReveal>
        </div>

        {/* Services Grid */}
        <StaggerReveal className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <StaggerItem key={service.href}>
              <ServiceCard service={service} index={index} />
            </StaggerItem>
          ))}
        </StaggerReveal>

        {/* View All Link */}
        <ScrollReveal className="mt-12 text-center">
          <Link
            href="/services"
            className="btn btn-expand inline-flex"
          >
            View All Services
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  service: (typeof services)[0];
  index: number;
}

function ServiceCard({ service, index }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={cardRef}
      className="group relative bg-white overflow-hidden shadow-lg shadow-black/5 hover:shadow-2xl hover:shadow-black/10 transition-all duration-500"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${service.image})` }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Number */}
        <div className="absolute bottom-6 right-6 text-6xl font-bold text-white/10" style={{ fontFamily: "var(--font-display)" }}>
          0{index + 1}
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        <h3 className="heading-card text-black mb-3">{service.title}</h3>
        <p className="text-gray-500 mb-6 leading-relaxed">{service.description}</p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-6">
          {service.features.map((feature) => (
            <span
              key={feature}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-700"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Link */}
        <Link
          href={service.href}
          className="inline-flex items-center gap-2 text-black font-medium group-hover:text-red-600 transition-colors"
        >
          Learn More
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
