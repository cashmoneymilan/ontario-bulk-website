"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const milestones = [
  {
    year: "1999",
    title: "The Beginning",
    description:
      "Ontario Bulk was founded with a single truck and a vision to transform bulk transportation in Ontario.",
  },
  {
    year: "2005",
    title: "Fleet Expansion",
    description:
      "Grew to 25 vehicles and expanded services to include dry bulk transport alongside our liquid operations.",
  },
  {
    year: "2010",
    title: "Food-Grade Certification",
    description:
      "Achieved FDA and CFIA certifications, opening doors to the food and beverage industry.",
  },
  {
    year: "2015",
    title: "Regional Growth",
    description:
      "Expanded operations across Southern Ontario, establishing partnerships with major manufacturers.",
  },
  {
    year: "2020",
    title: "Sustainability Initiative",
    description:
      "Launched our green fleet initiative, transitioning to more fuel-efficient vehicles.",
  },
  {
    year: "2024",
    title: "Industry Leadership",
    description:
      "Recognized as one of Ontario's top bulk transport providers with 150+ vehicles and 500+ clients.",
  },
];

export function TimelineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      className="section bg-steel-50 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-50" />

      <div className="container relative">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <ScrollReveal>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-12 h-[2px] bg-red-600" />
              <span className="text-sm font-semibold uppercase tracking-widest text-gray-500">
                Our Journey
              </span>
              <span className="w-12 h-[2px] bg-red-600" />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="heading-section text-black mb-6">
              25 Years of Growth
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-large text-gray-500">
              From humble beginnings to industry leadership, our story is one of
              continuous improvement and unwavering commitment to excellence.
            </p>
          </ScrollReveal>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-gray-200">
            <motion.div
              className="absolute top-0 left-0 right-0 bg-red-600 origin-top"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Milestones */}
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                className={`relative flex items-start gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  ease: [0.4, 0, 0.2, 1],
                }}
              >
                {/* Year Dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-red-600 border-4 border-white shadow-lg z-10" />

                {/* Content */}
                <div
                  className={`flex-1 ml-16 md:ml-0 ${
                    index % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:pl-16 md:text-left"
                  }`}
                >
                  <div className="bg-white rounded-xl p-6 shadow-lg shadow-black/5 hover:shadow-xl transition-shadow duration-300">
                    <div
                      className="text-2xl text-red-600 mb-2"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {milestone.year}
                    </div>
                    <h3 className="text-xl font-semibold text-black mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-500">{milestone.description}</p>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
