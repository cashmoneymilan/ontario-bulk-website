"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface ServiceData {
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

// ============================================
// LAYOUT 1: Split Hero (Liquid Bulk)
// Hero with content on left, image on right
// ============================================
export function SplitHeroLayout({
  title,
  description,
  heroImage,
  features,
  capabilities,
  applications,
}: ServiceData) {
  return (
    <>
      {/* Split Hero */}
      <section className="relative min-h-[80vh] flex items-center bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content */}
            <div className="pt-32 pb-16 lg:py-20">
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                <Link href="/" className="hover:text-black transition-colors">
                  Home
                </Link>
                <span>/</span>
                <Link href="/services" className="hover:text-black transition-colors">
                  Services
                </Link>
                <span>/</span>
                <span className="text-red-600">{title}</span>
              </div>

              <h1 className="heading-display text-black mb-6">{title}</h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                {description}
              </p>

              <Link href="/contact" className="btn btn-expand">
                Get a Quote
              </Link>
            </div>

            {/* Image */}
            <div className="relative hidden lg:block">
              <motion.div
                className="aspect-[4/5] overflow-hidden"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${heroImage})` }}
                />
              </motion.div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-red-600/10 -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Features - Alternating */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="space-y-24">
            {features.slice(0, 3).map((feature, index) => (
              <ScrollReveal key={feature.title}>
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "" : ""}`}>
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <span className="text-7xl font-bold text-red-600/20" style={{ fontFamily: "var(--font-display)" }}>
                      0{index + 1}
                    </span>
                    <h3 className="heading-section text-black mb-4 -mt-4">
                      {feature.title}
                    </h3>
                    <p className="text-large text-gray-600">{feature.description}</p>
                  </div>
                  <div className={`aspect-[4/3] bg-gray-200 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div
                      className="w-full h-full bg-cover bg-center"
                      style={{ backgroundImage: `url(${heroImage})` }}
                    />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="section bg-black">
        <div className="container">
          <ScrollReveal>
            <h2 className="heading-section text-white text-center mb-12">
              What We Transport
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {capabilities.map((capability, index) => (
              <motion.div
                key={capability}
                className="p-6 border border-white/10 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <span className="text-white">{capability}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="section bg-white">
        <div className="container">
          <ScrollReveal>
            <h2 className="heading-section text-black text-center mb-16">
              Industry Applications
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {applications.map((app, index) => (
              <ScrollReveal key={app.title} delay={index * 0.1}>
                <div className="p-8 bg-gray-50">
                  <h3 className="heading-card text-black mb-6">{app.title}</h3>
                  <ul className="space-y-3">
                    {app.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-gray-600">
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

// ============================================
// LAYOUT 2: Full Width Hero (Dry Bulk)
// Dramatic full-width image hero
// ============================================
export function FullWidthHeroLayout({
  title,
  description,
  heroImage,
  features,
  capabilities,
  applications,
}: ServiceData) {
  return (
    <>
      {/* Full Width Hero */}
      <section className="relative min-h-[70vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

        <div className="container relative pb-16 pt-32">
          <div className="flex items-center gap-2 text-gray-300 text-sm mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <span>/</span>
            <span className="text-red-500">{title}</span>
          </div>

          <div className="max-w-4xl">
            <h1 className="heading-display text-white mb-6">{title}</h1>
            <p className="text-xl text-gray-300 leading-relaxed">{description}</p>
          </div>
        </div>
      </section>

      {/* Features - Two Column Cards */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <ScrollReveal key={feature.title} delay={index * 0.1}>
                <div className="p-8 border-l-4 border-red-600 bg-gray-50">
                  <h3 className="heading-card text-black mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities - Horizontal Scroll */}
      <section className="section bg-red-600">
        <div className="container">
          <ScrollReveal>
            <h2 className="heading-section text-white mb-8">Materials We Handle</h2>
          </ScrollReveal>
          <div className="flex flex-wrap gap-3">
            {capabilities.map((capability, index) => (
              <motion.span
                key={capability}
                className="px-4 py-2 bg-white/10 text-white text-sm"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.03 }}
                viewport={{ once: true }}
              >
                {capability}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Applications - Large Cards */}
      <section className="section bg-gray-50">
        <div className="container">
          <ScrollReveal>
            <h2 className="heading-section text-black text-center mb-16">
              Serving Multiple Industries
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-6">
            {applications.map((app, index) => (
              <ScrollReveal key={app.title} delay={index * 0.1}>
                <div className="bg-white p-8 shadow-lg shadow-black/5 h-full">
                  <div className="w-12 h-12 bg-red-600 flex items-center justify-center text-white text-xl font-bold mb-6" style={{ fontFamily: "var(--font-display)" }}>
                    0{index + 1}
                  </div>
                  <h3 className="heading-card text-black mb-4">{app.title}</h3>
                  <ul className="space-y-2">
                    {app.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-gray-600">
                        <Check className="w-4 h-4 text-red-600" />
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

// ============================================
// LAYOUT 3: Solid Color Hero (Dump Truck)
// Bold color background with stats
// ============================================
export function SolidHeroLayout({
  title,
  description,
  heroImage,
  features,
  capabilities,
  applications,
}: ServiceData) {
  return (
    <>
      {/* Solid Color Hero */}
      <section className="relative min-h-[60vh] flex items-center bg-black">
        <div className="absolute inset-0 grid-pattern opacity-10" />

        <div className="container relative pt-32 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span>/</span>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
                <span>/</span>
                <span className="text-red-500">{title}</span>
              </div>

              <h1 className="heading-display text-white mb-6">{title}</h1>
              <p className="text-xl text-gray-300 leading-relaxed mb-8">{description}</p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
                <div>
                  <div className="text-3xl text-red-500" style={{ fontFamily: "var(--font-display)" }}>100+</div>
                  <div className="text-gray-400 text-sm">Trucks Ready</div>
                </div>
                <div>
                  <div className="text-3xl text-red-500" style={{ fontFamily: "var(--font-display)" }}>24/7</div>
                  <div className="text-gray-400 text-sm">Availability</div>
                </div>
                <div>
                  <div className="text-3xl text-red-500" style={{ fontFamily: "var(--font-display)" }}>3</div>
                  <div className="text-gray-400 text-sm">Pricing Options</div>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="aspect-square overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${heroImage})` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Options */}
      <section className="section bg-white">
        <div className="container">
          <ScrollReveal>
            <h2 className="heading-section text-black text-center mb-4">
              Flexible Pricing Options
            </h2>
            <p className="text-large text-gray-600 text-center max-w-2xl mx-auto mb-16">
              Choose the pricing model that best fits your project requirements.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { type: "By Load", desc: "Fixed rate per truck load", best: "Small projects" },
              { type: "Hourly", desc: "Pay only for time used", best: "Variable work" },
              { type: "Per Ton", desc: "Based on material weight", best: "Large volumes" },
            ].map((option, index) => (
              <ScrollReveal key={option.type} delay={index * 0.1}>
                <div className="p-8 bg-gray-50 text-center">
                  <h3 className="heading-card text-black mb-2">{option.type}</h3>
                  <p className="text-gray-600 mb-4">{option.desc}</p>
                  <span className="text-sm text-red-600">Best for: {option.best}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="section bg-gray-50">
        <div className="container">
          <ScrollReveal>
            <h2 className="heading-section text-black mb-12">Why Choose Us</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <ScrollReveal key={feature.title} delay={index * 0.1}>
                <div className="p-6 bg-white">
                  <h3 className="text-lg font-medium text-black mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities + Applications Combined */}
      <section className="section bg-black">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <ScrollReveal>
                <h2 className="heading-section text-white mb-8">What We Haul</h2>
              </ScrollReveal>
              <div className="grid grid-cols-2 gap-3">
                {capabilities.map((capability, index) => (
                  <motion.div
                    key={capability}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                    <span className="text-white text-sm">{capability}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <ScrollReveal>
                <h2 className="heading-section text-white mb-8">Applications</h2>
              </ScrollReveal>
              {applications.map((app, index) => (
                <motion.div
                  key={app.title}
                  className="mb-6"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-white font-medium mb-2">{app.title}</h3>
                  <p className="text-gray-400 text-sm">{app.items.join(" • ")}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ============================================
// LAYOUT 4: Emergency Style (Snow Removal)
// Urgent/seasonal feel with CTA prominent
// ============================================
export function EmergencyLayout({
  title,
  description,
  heroImage,
  features,
  capabilities,
  applications,
}: ServiceData) {
  return (
    <>
      {/* Hero with Urgent Banner */}
      <section className="relative">
        {/* Emergency Banner */}
        <div className="bg-red-600 py-3">
          <div className="container">
            <p className="text-white text-center text-sm font-medium">
              24/7 Emergency Response Available — Call (905) 555-1234
            </p>
          </div>
        </div>

        <div className="relative min-h-[60vh] flex items-center bg-gray-900">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/90 to-gray-900/70" />

          <div className="container relative pt-24 pb-16">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span>/</span>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
                <span>/</span>
                <span className="text-red-500">{title}</span>
              </div>

              <h1 className="heading-display text-white mb-6">{title}</h1>
              <p className="text-xl text-gray-300 leading-relaxed mb-8">{description}</p>

              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="btn btn-accent">
                  Request Service
                </Link>
                <a href="tel:+19055551234" className="btn bg-white text-black hover:bg-gray-100">
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="py-12 bg-white border-b">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "24/7", label: "Emergency Response" },
              { value: "15+", label: "Years Experience" },
              { value: "100+", label: "Properties Served" },
              { value: "Same Day", label: "Service Available" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-2xl md:text-3xl text-red-600 mb-1" style={{ fontFamily: "var(--font-display)" }}>
                  {stat.value}
                </div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid with Icons */}
      <section className="section bg-gray-50">
        <div className="container">
          <ScrollReveal>
            <h2 className="heading-section text-black text-center mb-16">
              Complete Winter Maintenance
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <ScrollReveal key={feature.title} delay={index * 0.1}>
                <div className="p-8 bg-white shadow-lg shadow-black/5">
                  <div className="w-12 h-12 bg-red-600 flex items-center justify-center mb-6">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="heading-card text-black mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section bg-black">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ScrollReveal>
                <h2 className="heading-section text-white mb-6">
                  Properties We Service
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="text-gray-300 mb-8">
                  We specialize in commercial and industrial snow removal, keeping your business accessible and safe all winter long.
                </p>
              </ScrollReveal>

              <div className="space-y-6">
                {applications.map((app, index) => (
                  <motion.div
                    key={app.title}
                    className="p-6 border border-white/10"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-white font-medium mb-3">{app.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {app.items.map((item) => (
                        <span key={item} className="text-sm text-gray-400">
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${heroImage})` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities List */}
      <section className="section bg-white">
        <div className="container">
          <ScrollReveal>
            <h2 className="heading-section text-black text-center mb-12">
              Our Capabilities
            </h2>
          </ScrollReveal>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {capabilities.map((capability, index) => (
                <motion.div
                  key={capability}
                  className="flex items-center gap-3 p-4 bg-gray-50"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.03 }}
                  viewport={{ once: true }}
                >
                  <Check className="w-5 h-5 text-red-600 flex-shrink-0" />
                  <span className="text-gray-700">{capability}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-red-600">
        <div className="container text-center">
          <h2 className="heading-section text-white mb-4">
            Ready for Winter?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Don&apos;t wait until the first snowfall. Secure your seasonal contract today.
          </p>
          <Link href="/contact" className="btn bg-white text-black hover:bg-gray-100">
            Get Your Free Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
