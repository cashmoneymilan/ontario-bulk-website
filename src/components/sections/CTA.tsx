"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "../ui/ScrollReveal";

export function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <motion.div
        className="absolute inset-0"
        style={{ y: backgroundY }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070)",
          }}
        />
        <div className="absolute inset-0 bg-black/90" />
        <div className="absolute inset-0 noise pointer-events-none" />
      </motion.div>

      {/* Diagonal Accent */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-red-600/10 -skew-x-12 -translate-x-1/4" />

      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl text-white mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Let&apos;s Work Together
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Contact us to discuss how Ontario Bulk can provide reliable, efficient
              transport solutions tailored to your business needs.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="btn btn-expand"
              >
                Contact Us
              </Link>
              <a
                href="tel:+19055551234"
                className="btn bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm"
              >
                (905) 555-1234
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
