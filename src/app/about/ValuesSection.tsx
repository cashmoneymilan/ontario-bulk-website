"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const values = [
  {
    title: "Safety",
    description:
      "Safety is our top priority. We maintain rigorous safety protocols that protect our cargo, our crew, and the communities we serve.",
  },
  {
    title: "Reliability",
    description:
      "We understand that your business depends on timely deliveries. Our 99% on-time delivery rate reflects our commitment to dependability.",
  },
  {
    title: "Innovation",
    description:
      "We continuously invest in the latest technology and equipment to improve efficiency and reduce environmental impact.",
  },
  {
    title: "Sustainability",
    description:
      "We're committed to reducing our carbon footprint through fuel-efficient vehicles and sustainable business practices.",
  },
  {
    title: "Integrity",
    description:
      "Honesty and transparency guide every interaction. We build lasting relationships through trust and mutual respect.",
  },
];

export function ValuesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <>
      <section ref={sectionRef} className="section bg-white">
        <div className="container">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <ScrollReveal>
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="w-12 h-[2px] bg-red-600" />
                <span className="text-sm font-medium uppercase tracking-widest text-gray-500">
                  Our Core Values
                </span>
                <span className="w-12 h-[2px] bg-red-600" />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="heading-section text-black mb-6">
                What Drives Us Forward
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-large text-gray-500">
                Our values aren&apos;t just words on a wall—they&apos;re the foundation of
                every decision we make and every mile we drive.
              </p>
            </ScrollReveal>
          </div>

          {/* Values Grid - Flexbox to center last row */}
          <div className="flex flex-wrap justify-center gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="group relative w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)]"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.4, 0, 0.2, 1],
                }}
              >
                <div className="p-8 bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:shadow-black/5 transition-all duration-500 h-full">
                  {/* Content */}
                  <h3 className="heading-card text-black mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement - Full Width */}
      <section className="py-24 lg:py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 noise pointer-events-none" />
        <div className="container relative">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <h3 className="text-sm font-medium uppercase tracking-widest text-red-500 mb-6">
                Our Mission
              </h3>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p
                className="text-2xl md:text-3xl lg:text-4xl text-white leading-relaxed font-light"
                style={{ fontFamily: "var(--font-display)" }}
              >
                &quot;To provide safe, reliable, and efficient bulk transportation
                services that exceed our customers&apos; expectations while fostering
                sustainable growth for our team and community.&quot;
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
