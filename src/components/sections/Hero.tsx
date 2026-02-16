"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const slides = [
  {
    title: "Transforming How",
    titleHighlight: "Goods Move",
    subtitle: "Setting new standards in how goods are moved",
    description:
      "Comprehensive supply chain solutions for manufacturers, distributors, and wholesalers across Ontario.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070",
    cta: { text: "Our Services", href: "/services" },
  },
  {
    title: "Liquid Bulk",
    titleHighlight: "Excellence",
    subtitle: "Food-grade to industrial chemicals",
    description:
      "Specialized tankers designed for stability and safety, transporting everything from sugars to asphalt.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070",
    cta: { text: "Learn More", href: "/services/liquid-bulk" },
  },
  {
    title: "Dry Bulk",
    titleHighlight: "Solutions",
    subtitle: "From cement to food-grade products",
    description:
      "Versatile fleet of aluminum and steel barrel tankers for construction and food industries.",
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2070",
    cta: { text: "Explore Services", href: "/services/dry-bulk" },
  },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { scrollY } = useScroll();

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 6000, stopOnInteraction: false }),
  ]);

  useEffect(() => {
    if (emblaApi) {
      emblaApi.on("select", () => {
        setCurrentSlide(emblaApi.selectedScrollSnap());
      });
    }
  }, [emblaApi]);

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  // Parallax transforms
  const y = useTransform(scrollY, [0, 800], [0, 300]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 800], [1, 1.1]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] overflow-hidden bg-black"
    >
      {/* Background Carousel */}
      <div className="absolute inset-0 overflow-hidden" ref={emblaRef}>
        <div className="flex h-full">
          {slides.map((slide, index) => (
            <div key={index} className="relative flex-[0_0_100%] min-w-0 h-full">
              <motion.div
                className="absolute inset-0"
                style={{ scale }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* Noise Overlay */}
      <div className="absolute inset-0 noise pointer-events-none" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />

      {/* Content */}
      <div
        className="relative h-full container flex items-center"
      >
        <div className="max-w-3xl pt-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              {/* Label */}
              <motion.div
                className="inline-flex items-center gap-2 mb-6"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="w-12 h-[2px] bg-red-600" />
                <span className="text-sm font-medium uppercase tracking-widest text-red-500">
                  {slides[currentSlide].subtitle}
                </span>
              </motion.div>

              {/* Title */}
              <h1 className="heading-display text-white mb-6">
                {slides[currentSlide].title.split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    className="inline-block mr-[0.25em]"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.1 + i * 0.05,
                      duration: 0.6,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
                {slides[currentSlide].titleHighlight && (
                  <>
                    <br />
                    {slides[currentSlide].titleHighlight.split(" ").map((word, i) => (
                      <motion.span
                        key={`highlight-${i}`}
                        className="inline-block mr-[0.25em] text-red-500"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.2 + i * 0.05,
                          duration: 0.6,
                          ease: [0.4, 0, 0.2, 1],
                        }}
                      >
                        {word}
                      </motion.span>
                    ))}
                  </>
                )}
              </h1>

              {/* Description */}
              <motion.p
                className="text-xl md:text-2xl text-gray-300 max-w-2xl leading-relaxed mb-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {slides[currentSlide].description}
              </motion.p>

              {/* CTAs */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Link
                  href={slides[currentSlide].cta.href}
                  className="btn btn-expand"
                >
                  {slides[currentSlide].cta.text}
                </Link>
                <Link
                  href="/about"
                  className="btn bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm"
                >
                  <Play className="w-4 h-4" />
                  Watch Our Story
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slide Navigation */}
      <div className="absolute bottom-12 left-0 right-0">
        <div className="container flex items-center justify-between">
          {/* Dots */}
          <div className="flex items-center gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`transition-all duration-300 ${
                  currentSlide === index
                    ? "w-12 h-2 bg-red-600 rounded-full"
                    : "w-2 h-2 bg-white/30 rounded-full hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={scrollPrev}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollNext}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span className="text-xs text-white/50 uppercase tracking-widest">Scroll</span>
        <motion.div
          className="w-[1px] h-16 bg-gradient-to-b from-white/50 to-transparent"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
