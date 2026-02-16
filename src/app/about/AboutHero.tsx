"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function AboutHero() {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-red-600">
      {/* Content */}
      <div className="container relative pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div>
            <ScrollReveal>
              <h1 className="heading-display text-white mb-8">
                Building Trust Through Excellence
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                For over 25 years, Ontario Bulk has been transforming the cargo
                transportation industry by setting new standards in how goods are
                moved across diverse sectors.
              </p>
            </ScrollReveal>

            {/* Stats Row */}
            <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-white/20">
              {[
                { value: "25+", label: "Years Experience" },
                { value: "150+", label: "Fleet Vehicles" },
                { value: "500+", label: "Happy Clients" },
                { value: "24/7", label: "Support Available" },
              ].map((stat, index) => (
                <ScrollReveal key={stat.label} delay={0.3 + index * 0.1}>
                  <div>
                    <div
                      className="text-3xl md:text-4xl text-white mb-1"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-white/70 text-sm">{stat.label}</div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Side Image */}
          <div className="relative hidden lg:block">
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url(https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200)",
                  }}
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-black/20 -z-10" />
            </motion.div>
          </div>
        </div>
      </div>

    </section>
  );
}
