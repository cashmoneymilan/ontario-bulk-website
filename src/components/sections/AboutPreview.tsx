"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowRight, Shield, Clock, Award, Users } from "lucide-react";
import { ScrollReveal } from "../ui/ScrollReveal";

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description: "Rigorous safety protocols protect cargo and crew",
  },
  {
    icon: Clock,
    title: "Reliability",
    description: "On-time delivery you can count on, every time",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Certified equipment and trained professionals",
  },
  {
    icon: Users,
    title: "Partnership",
    description: "Long-term relationships built on trust",
  },
];

export function AboutPreviewSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.95]);

  return (
    <section ref={sectionRef} className="section bg-white overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <div className="relative order-2 lg:order-1">
            <motion.div
              ref={imageRef}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden"
              style={{ y: imageY, scale: imageScale }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1200)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />

              {/* Experience Badge */}
              <motion.div
                className="absolute bottom-8 left-8 bg-white rounded-xl p-6 shadow-2xl"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 }}
              >
                <div
                  className="text-5xl font-normal text-navy-900 mb-1"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  25+
                </div>
                <div className="text-steel-500 font-medium">
                  Years of Excellence
                </div>
              </motion.div>
            </motion.div>

            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-amber-500/10 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-navy-200 rounded-2xl -z-10" />
          </div>

          {/* Content Column */}
          <div className="order-1 lg:order-2">
            <ScrollReveal>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-12 h-[2px] bg-amber-500" />
                <span className="text-sm font-semibold uppercase tracking-widest text-navy-600">
                  About Ontario Bulk
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="heading-section text-navy-900 mb-6">
                Transforming How{" "}
                <span className="text-amber-600">Goods Move</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-large text-steel-500 mb-8">
                For over two decades, Ontario Bulk has been at the forefront of bulk
                transportation in Canada. We&apos;ve built our reputation on reliability,
                safety, and a deep understanding of our clients&apos; needs.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-steel-500 mb-10">
                Our comprehensive fleet and experienced team enable us to handle
                everything from food-grade liquids to heavy construction materials,
                all while maintaining the highest standards of safety and efficiency.
              </p>
            </ScrollReveal>

            {/* Values Grid */}
            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-navy-100 flex items-center justify-center text-navy-800 flex-shrink-0">
                    <value.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-1">
                      {value.title}
                    </h4>
                    <p className="text-sm text-steel-500">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <ScrollReveal delay={0.6}>
              <Link href="/about" className="btn btn-primary inline-flex">
                Learn Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
