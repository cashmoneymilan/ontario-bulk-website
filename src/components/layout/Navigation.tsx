"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Liquid Bulk Transport",
    description: "Food-grade liquids, chemicals, and hot substances",
    href: "/services/liquid-bulk",
  },
  {
    title: "Dry Bulk Transport",
    description: "Cement, pellets, feed, and construction materials",
    href: "/services/dry-bulk",
  },
  {
    title: "Dump Truck Services",
    description: "Hauling by load, hour, or ton",
    href: "/services/dump-truck",
  },
  {
    title: "Snow Removal",
    description: "Commercial snow clearing and salting",
    href: "/services/snow-removal",
  },
];

const industries = [
  { title: "Food & Beverage", href: "/industries#food-beverage" },
  { title: "Construction", href: "/industries#construction" },
  { title: "Chemical", href: "/industries#chemical" },
  { title: "Polymer", href: "/industries#polymer" },
  { title: "Fuel", href: "/industries#fuel" },
  { title: "Aggregates", href: "/industries#aggregates" },
];

export function Navigation() {
  const [isVisible, setIsVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Hide navbar on scroll down, show on scroll up
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white shadow-sm ${
          isVisible ? "translate-y-0 transition-transform duration-300" : "-translate-y-full transition-none"
        }`}
      >
        {/* Main Nav */}
        <nav className="container">
          <div className="flex items-center justify-between py-4">
            {/* Logo - Text Only */}
            <Link href="/" className="relative z-10">
              <div
                className="text-2xl font-bold tracking-tight text-black"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Ontario Bulk
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {/* About */}
              <Link
                href="/about"
                className="px-5 py-3 text-[15px] font-medium text-black hover:text-red-600 transition-colors rounded-lg"
              >
                About
              </Link>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown("services")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1.5 px-5 py-3 text-[15px] font-medium text-black hover:text-red-600 transition-colors rounded-lg">
                  Services
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      activeDropdown === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {activeDropdown === "services" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
                    >
                      {/* Indicator triangle */}
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 border-l border-t border-gray-200" />

                      <div className="relative bg-white shadow-2xl shadow-black/10 border border-gray-200 py-6 px-8 min-w-[500px]">
                        <div className="grid grid-cols-2 gap-x-12 gap-y-1">
                          {/* Left column - description */}
                          <div className="pr-8 border-r border-gray-100">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3">
                              Our Services
                            </h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                              Comprehensive bulk transport solutions for diverse industries across Ontario.
                            </p>
                          </div>

                          {/* Right column - links */}
                          <div className="space-y-1">
                            {services.map((service) => (
                              <Link
                                key={service.href}
                                href={service.href}
                                className="block py-2 text-[15px] text-black hover:text-red-600 transition-colors"
                              >
                                {service.title}
                              </Link>
                            ))}
                            <div className="pt-3 mt-3 border-t border-gray-100">
                              <Link
                                href="/services"
                                className="flex items-center gap-2 text-sm font-medium text-black hover:text-red-600 transition-colors"
                              >
                                View All Services
                                <ArrowRight className="w-4 h-4" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Industries Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown("industries")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1.5 px-5 py-3 text-[15px] font-medium text-black hover:text-red-600 transition-colors rounded-lg">
                  Industries
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      activeDropdown === "industries" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {activeDropdown === "industries" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
                    >
                      {/* Indicator triangle */}
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 border-l border-t border-gray-200" />

                      <div className="relative bg-white shadow-2xl shadow-black/10 border border-gray-200 py-6 px-8 min-w-[400px]">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
                          Industries We Serve
                        </h3>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                          {industries.map((industry) => (
                            <Link
                              key={industry.href}
                              href={industry.href}
                              className="block py-2 text-[15px] text-black hover:text-red-600 transition-colors"
                            >
                              {industry.title}
                            </Link>
                          ))}
                        </div>
                        <div className="pt-4 mt-4 border-t border-gray-100">
                          <Link
                            href="/industries"
                            className="flex items-center gap-2 text-sm font-medium text-black hover:text-red-600 transition-colors"
                          >
                            All Industries
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Blog */}
              <Link
                href="/blog"
                className="px-5 py-3 text-[15px] font-medium text-black hover:text-red-600 transition-colors rounded-lg"
              >
                Blog
              </Link>

              {/* Contact */}
              <Link
                href="/contact"
                className="px-5 py-3 text-[15px] font-medium text-red-600 hover:text-red-700 transition-colors rounded-lg"
              >
                Contact
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-black hover:bg-gray-50 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl"
            >
              <div className="p-6 pt-20">
                <nav className="space-y-1">
                  <Link
                    href="/about"
                    className="block px-4 py-3 text-lg font-medium text-black hover:bg-gray-50 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    About
                  </Link>
                  <Link
                    href="/services"
                    className="block px-4 py-3 text-lg font-medium text-black hover:bg-gray-50 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Services
                  </Link>
                  <div className="pl-4 space-y-1">
                    {services.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        className="block px-4 py-2 text-gray-500 hover:text-black hover:bg-gray-50 rounded-lg"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/industries"
                    className="block px-4 py-3 text-lg font-medium text-black hover:bg-gray-50 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Industries
                  </Link>
                  <Link
                    href="/blog"
                    className="block px-4 py-3 text-lg font-medium text-black hover:bg-gray-50 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Blog
                  </Link>
                  <Link
                    href="/contact"
                    className="block px-4 py-3 text-lg font-medium text-black hover:bg-gray-50 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Contact
                  </Link>
                </nav>

                <div className="mt-8 text-center text-sm text-gray-500">
                  <p>2 County Ct Blvd #400</p>
                  <p>Brampton, ON L6W 3X7</p>
                  <a
                    href="tel:+19055551234"
                    className="text-black font-medium mt-2 block"
                  >
                    (905) 555-1234
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
