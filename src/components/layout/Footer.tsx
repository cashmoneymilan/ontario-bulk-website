"use client";

import Link from "next/link";
import { Linkedin, Facebook, Instagram } from "lucide-react";

const footerLinks = {
  services: [
    { title: "Liquid Bulk Transport", href: "/services/liquid-bulk" },
    { title: "Dry Bulk Transport", href: "/services/dry-bulk" },
    { title: "Dump Truck Services", href: "/services/dump-truck" },
    { title: "Snow Removal", href: "/services/snow-removal" },
  ],
  company: [
    { title: "About Us", href: "/about" },
    { title: "Industries", href: "/industries" },
    { title: "Blog", href: "/blog" },
    { title: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 diagonal-lines" />
      </div>

      {/* Main Footer */}
      <div className="relative container py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <div
                className="text-2xl font-light tracking-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Ontario Bulk
              </div>
            </Link>
            <p className="mt-6 text-gray-400 max-w-sm leading-relaxed">
              Transforming the cargo transportation industry by setting new
              standards in how goods are moved across diverse sectors.
            </p>

            {/* Contact Info - No Icons */}
            <div className="mt-8 space-y-3 text-gray-400">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-white transition-colors"
              >
                2 County Ct Blvd #400
                <br />
                Brampton, ON L6W 3X7, Canada
              </a>
              <a
                href="tel:+19055551234"
                className="block hover:text-white transition-colors"
              >
                (905) 555-1234
              </a>
              <a
                href="mailto:info@ontariobulk.com"
                className="block hover:text-white transition-colors"
              >
                info@ontariobulk.com
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-5">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-medium uppercase tracking-wider text-gray-500 mb-6">
              Services
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-medium uppercase tracking-wider text-gray-500 mb-6">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/10">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-gray-500">
            <p>
              &copy; {new Date().getFullYear()} Ontario Bulk. All rights
              reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
