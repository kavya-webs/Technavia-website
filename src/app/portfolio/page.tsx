import React from "react";
import { Metadata } from "next";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { PortfolioShowcase } from "@/components/results/PortfolioShowcase";
import { BookSection } from "@/components/sections/BookSection";
import { BreadcrumbJsonLd, PortfolioItemListJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: {
    absolute: "Portfolio: Live Websites & Builds | Technavia",
  },
  description:
    "Browse live production websites and concept demonstrations built by Technavia Technology for search clarity, speed, and customer enquiries.",
  alternates: {
    canonical: "https://technaviatechnology.com/portfolio",
  },
  openGraph: {
    title: "Portfolio — Live Websites & Interactive Builds | Technavia Technology",
    description:
      "Inspect live production websites and fast-loading conversion systems built by Technavia Technology.",
    url: "https://technaviatechnology.com/portfolio",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — Live Portfolio Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio — Live Websites & Systems | Technavia Technology",
    description: "Inspect live websites and conversion systems from Technavia Technology.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

export default function PortfolioPage() {
  return (
    <div className="flex flex-col w-full bg-[#0B0D10] text-[#F8F8F5]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Results", item: "/results" },
          { name: "Portfolio", item: "/portfolio" },
        ]}
      />
      <PortfolioItemListJsonLd
        pageUrl="https://technaviatechnology.com/portfolio"
        name="Portfolio — Live Websites & Builds | Technavia Technology"
        description="Live production websites, authorized hosted builds, and additional website development work by Technavia Technology."
        items={[
          {
            name: "Seravolve",
            description: "Production Shopify D2C skincare store featuring a 3-step skin chemistry quiz and June–Oct 2026 SEO growth.",
            url: "https://technaviatechnology.com/results/seravolve",
            image: "/images/results/seravolve.webp",
            genre: "Website Development, SEO",
          },
          {
            name: "TGmedia",
            description: "Authorized self-hosted Next.js marketing agency website paired with SEO growth from zero.",
            url: "https://technaviatechnology.com/results/tg-media",
            image: "/images/results/tg_media.webp",
            genre: "Website Development, SEO",
          },
          {
            name: "CosmoSolar",
            description: "July 2026 Next.js renewable energy website build (authorized hosted mirror).",
            url: "https://technaviatechnology.com/results/cosmo-solor",
            image: "/images/results/cosmo_solor.webp",
            genre: "Website Development",
          },
          {
            name: "Express Glow Car Wash",
            description: "Live website build for a UAE eco-friendly car wash and valet service featuring service breakdowns and contact enquiries.",
            url: "https://glow-car-wash.vercel.app/",
            image: "/images/results/express_glow_car_wash.webp",
            genre: "Website Development",
          },
        ]}
      />

      <SubpageHero
        pageName="PORTFOLIO"
        parentCrumb={{ label: "Selected Work", href: "/results" }}
        titleLine1="Websites built for"
        titleLine2="search and clarity."
        highlightLine2={true}
        subtitle="Open any project preview below to inspect responsive layouts, user journeys, and technical foundations across production websites and concept demonstrations."
        primaryCta={{ label: "Discuss Your Growth Goals", href: "/services/seo#service-book" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
        backgroundImage="/images/case-studies/insights_4.webp"
        wireframeNumber="03"
        statusPills={[
          { text: "PRODUCTION & CONCEPT WORK", variant: "brass" },
          { text: "RESPONSIVE LAYOUTS", variant: "ghost" },
          { text: "SEO + CONVERSION READY", variant: "outline" },
        ]}
      />

      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14 max-w-[1280px] mx-auto w-full">
        <PortfolioShowcase />
      </section>

      <BookSection />
    </div>
  );
}
