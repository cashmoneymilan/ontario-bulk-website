"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const team = [
  {
    name: "Michael Chen",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400",
    linkedin: "#",
    email: "michael@ontariobulk.com",
  },
  {
    name: "Sarah Mitchell",
    role: "Director of Operations",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400",
    linkedin: "#",
    email: "sarah@ontariobulk.com",
  },
  {
    name: "David Thompson",
    role: "Fleet Manager",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400",
    linkedin: "#",
    email: "david@ontariobulk.com",
  },
  {
    name: "Jennifer Lee",
    role: "Safety Director",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400",
    linkedin: "#",
    email: "jennifer@ontariobulk.com",
  },
];

export function TeamSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="section bg-white">
      <div className="container">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <ScrollReveal>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-12 h-[2px] bg-amber-500" />
              <span className="text-sm font-semibold uppercase tracking-widest text-navy-600">
                Leadership
              </span>
              <span className="w-12 h-[2px] bg-amber-500" />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="heading-section text-navy-900 mb-6">
              Meet Our Team
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-large text-steel-500">
              Our experienced leadership team brings decades of industry expertise
              to ensure excellence in everything we do.
            </p>
          </ScrollReveal>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              className="group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              {/* Image */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-6">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${member.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Social Links */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-3 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <a
                    href={member.linkedin}
                    className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-navy-800 hover:bg-amber-500 hover:text-white transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={`mailto:${member.email}`}
                    className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-navy-800 hover:bg-amber-500 hover:text-white transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Info */}
              <div className="text-center">
                <h3 className="text-xl font-semibold text-navy-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-steel-500">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Join Team CTA */}
        <ScrollReveal className="mt-16 text-center">
          <div className="inline-block p-8 bg-steel-50 rounded-2xl">
            <h3 className="text-xl font-semibold text-navy-900 mb-2">
              Join Our Growing Team
            </h3>
            <p className="text-steel-500 mb-4">
              We&apos;re always looking for talented individuals to join our team.
            </p>
            <a
              href="/careers"
              className="text-amber-600 font-semibold hover:text-amber-700 transition-colors"
            >
              View Open Positions →
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
