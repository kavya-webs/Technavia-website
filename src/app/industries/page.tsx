import React from "react";
import { Metadata } from "next";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ResultsSection } from "@/components/sections/ResultsSection";
import { BookSection } from "@/components/sections/BookSection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Industries We Work With — Search Growth & Web Systems",
  description:
    "See how Technavia Technology helps service businesses, B2B teams, clinics, real estate groups, and e-commerce brands improve search visibility and enquiries.",
  alternates: {
    canonical: "https://technaviatechnology.com/industries",
  },
  openGraph: {
    title: "Industries & Sectors Engineered to Rank | Technavia Technology",
    description:
      "Discover our specialized web engineering and LLM search optimization across six core B2B sectors: SaaS, agencies, healthcare clinics, logistics, and D2C.",
    url: "https://technaviatechnology.com/industries",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — Industries & Specialized Sectors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Industries & Sectors Engineered to Rank | Technavia Technology",
    description:
      "Discover our specialized web engineering and LLM search optimization across six core B2B sectors: SaaS, agencies, healthcare clinics, logistics, and D2C.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

export default function IndustriesPage() {
  return (
    <div className="flex flex-col w-full">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Industries", item: "/industries" },
        ]}
      />
      {/* Subpage Hero with Photographic Background & Split-Line Animation */}
      <SubpageHero
        pageName="Industries"
        titleLine1="Built for businesses"
        titleLine2="that rely on trust."
        subtitle="Search visibility strategies, clear websites, and practical follow-up systems tailored to how your buyers actually research and enquire."
        backgroundImage="/images/industries/agencies.webp"
        wireframeNumber="06"
        statusPills={[
          { text: "SERVICE & B2B TEAMS", variant: "brass" },
          { text: "E-COMMERCE BRANDS", variant: "ghost" },
          { text: "INDIA & INTERNATIONAL", variant: "outline" },
        ]}
        primaryCta={{ label: "EXPLORE SERVICES", href: "/services" }}
        secondaryCta={{ label: "DISCUSS YOUR GOALS", href: "/book" }}
      />

      {/* Enriched Industry Directory Grid with Local Photography & Glassmorphic Plates */}
      <IndustriesSection variant="grid" showHeader={false} />

      {/* Embedded Results & Book Sections */}
      <ResultsSection />
      <BookSection />
    </div>
  );
}
