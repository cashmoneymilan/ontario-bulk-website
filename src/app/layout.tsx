import type { Metadata } from "next";
import { Geist, Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";

// Font 1: Geist (Homepage)
const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-geist",
  display: "swap",
});

// Font 2: Instrument Sans (About page)
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument",
  display: "swap",
});

// Font 3: Afacad - loaded from Google Fonts CDN via CSS
// Font 4: Savate - loaded from Google Fonts CDN via CSS

export const metadata: Metadata = {
  title: "Ontario Bulk | Transforming Cargo Transportation",
  description:
    "Ontario Bulk provides liquid bulk transport, dry bulk transport, dump truck services, and snow removal across Ontario, Canada. Setting new standards in cargo transportation.",
  keywords: [
    "bulk transport",
    "trucking",
    "logistics",
    "Ontario",
    "Canada",
    "freight",
    "liquid bulk",
    "dry bulk",
    "dump truck",
  ],
  openGraph: {
    title: "Ontario Bulk | Transforming Cargo Transportation",
    description:
      "Setting new standards in how goods are moved across diverse sectors.",
    type: "website",
    locale: "en_CA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${instrumentSans.variable}`}>
      <head>
        {/* Load Afacad and Savate from Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Afacad:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
