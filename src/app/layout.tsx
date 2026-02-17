import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument",
  display: "swap",
});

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
    <html lang="en" className={instrumentSans.variable}>
      <body className="antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
