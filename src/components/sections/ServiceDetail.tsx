"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface ServiceDetailProps {
  icon: ReactNode;
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  features: {
    title: string;
    description: string;
  }[];
  capabilities: string[];
  applications: {
    title: string;
    items: string[];
  }[];
}

export function ServiceDetailLayout({
  icon,
  title,
  subtitle,
  description,
  heroImage,
  features,
  capabilities,
  applications,
}: ServiceDetailProps) {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center bg-black">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70" />

        <div className="container relative pt-32 pb-16">
          <div className="max-w-3xl">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/services"
                className="hover:text-white transition-colors"
              >
                Services
              </Link>
              <span>/</span>
              <span className="text-red-500">{title}</span>
            </div>

            <h1 className="heading-display text-white mb-6">{title}</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-3xl mb-16">
            <ScrollReveal>
              <h2 className="heading-section text-black mb-6">
                Why Choose Our {title}
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="text-large text-gray-600">
                We&apos;ve invested in the best equipment and trained the most
                experienced operators to ensure your cargo arrives safely and on
                time.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <ScrollReveal key={feature.title} delay={index * 0.1}>
                <div className="p-8 bg-gray-50 hover:bg-white hover:shadow-xl hover:shadow-black/5 transition-all duration-500">
                  <h3 className="heading-card text-black mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section bg-black relative overflow-hidden">
        <div className="absolute inset-0 noise pointer-events-none" />
        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ScrollReveal>
                <h2 className="heading-section text-white mb-6">
                  Our Capabilities
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="text-large text-gray-300 mb-8">
                  Our fleet and team are equipped to handle a wide range of
                  materials and requirements, ensuring flexibility and
                  reliability for your operations.
                </p>
              </ScrollReveal>

              <div className="grid sm:grid-cols-2 gap-4">
                {capabilities.map((capability, index) => (
                  <motion.div
                    key={capability}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-white">{capability}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Image/Visual */}
            <div className="relative">
              <div className="aspect-square bg-gray-800 overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${heroImage})` }}
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-red-600/20 -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <ScrollReveal>
              <h2 className="heading-section text-black mb-6">
                Common Applications
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="text-large text-gray-600">
                Our services cater to various industries with specific material
                handling requirements.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {applications.map((app, index) => (
              <ScrollReveal key={app.title} delay={index * 0.1}>
                <div className="bg-white p-8 shadow-lg shadow-black/5">
                  <h3 className="heading-card text-black mb-4">
                    {app.title}
                  </h3>
                  <ul className="space-y-2">
                    {app.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-gray-600"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
