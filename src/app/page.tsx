import type { Metadata } from "next";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingHero } from "@/components/landing/LandingHero";
import { LandingMetrics } from "@/components/landing/LandingMetrics";
import { LandingReceptionShowcase } from "@/components/landing/LandingReceptionShowcase";
import { LandingFeatures } from "@/components/landing/LandingFeatures";
import { LandingWorkflow } from "@/components/landing/LandingWorkflow";
import { LandingPricing } from "@/components/landing/LandingPricing";
import { LandingFaqAndContact } from "@/components/landing/LandingFaqAndContact";
import { LandingFooter } from "@/components/landing/LandingFooter";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://yospa.ma").replace(/\/+$/, "");

export const metadata: Metadata = {
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    alternateLocale: ["en_US"],
    url: siteUrl,
    siteName: "YoSpa",
    title: "YoSpa — Logiciel de gestion pour Spas, Hammams & Centres de Bien-être au Maroc",
    description:
      "Pilotez votre spa avec sérénité : réservations, équipes, praticiennes, soins, stock produits et chiffre d'affaires en MAD.",
    images: [
      {
        url: "/images/landing/dashboard.png",
        width: 1920,
        height: 1080,
        alt: "Tableau de bord YoSpa pour spas et hammams au Maroc",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "YoSpa — Logiciel de gestion pour Spas & Hammams au Maroc",
    description:
      "Agenda des réservations, gestion multi-équipes, clients, stock produits et rapports financiers en MAD.",
    images: ["/images/landing/dashboard.png"],
  },
};

const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "YoSpa",
  url: siteUrl,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  inLanguage: ["fr-MA", "en"],
  areaServed: "MA",
  description:
    "Logiciel tout-en-un de gestion pour spas, hammams, instituts de beauté et centres de bien-être au Maroc : réservations, équipes, clients, stock produits et rapports en MAD.",
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "199",
    highPrice: "399",
    priceCurrency: "MAD",
    offerCount: "3",
    availability: "https://schema.org/InStock",
    url: `${siteUrl}/#pricing`,
  },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#33283D] flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationJsonLd) }}
      />

      <LandingNavbar />

      <main className="flex-1">
        <LandingHero />
        <LandingMetrics />
        <LandingReceptionShowcase />
        <LandingFeatures />
        <LandingWorkflow />
        <LandingPricing />
        <LandingFaqAndContact />
      </main>

      <LandingFooter />
    </div>
  );
}
