import type { Metadata } from "next";
import { Anton, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import { site } from "@/config/site";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = IBM_Plex_Mono({ weight: ["400", "500"], subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: "VS Fitness Club — Premium Gym in Shobhagpura, Udaipur",
    template: "%s | VS Fitness Club",
  },
  description: `VS Fitness Club — since ${site.since}, ${site.locality}. ${site.tagline}: strength, cardio, personal training and a guided fitness journey. Call or WhatsApp ${site.phoneDisplay}.`,
  keywords: [
    "gym in Udaipur",
    "VS Fitness Club",
    "fitness club Shobhagpura",
    "gym near me Udaipur",
    "personal trainer Udaipur",
    "BMI calculator",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "VS Fitness Club — Premium Gym in Shobhagpura, Udaipur",
    description: `Quality Fitness & Wellness since ${site.since}. Strength, cardio, personal training in Shobhagpura, Udaipur.`,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "VS Fitness Club, Udaipur" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthClub",
  name: site.name,
  description: `Premium fitness club in Udaipur since ${site.since}. ${site.tagline}.`,
  telephone: "+919166545323",
  url: site.siteUrl,
  foundingDate: "2019",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street ?? "Shobhagpura",
    addressLocality: "Udaipur",
    addressRegion: "Rajasthan",
    postalCode: "313001",
    addressCountry: "IN",
  },
  sameAs: [site.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable} ${mono.variable}`}>
      <body className="bg-ink font-sans text-white antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-accent focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}