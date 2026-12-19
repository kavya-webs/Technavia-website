import React from "react";
import { Metadata } from "next";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { BookSection } from "@/components/sections/BookSection";
import { ResultsGridWithPreview } from "@/components/results/ResultsGridWithPreview";
import { SeoBeforeAfterProof } from "@/components/sections/SeoBeforeAfterProof";
import { BreadcrumbJsonLd, PortfolioItemListJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: {
    absolute: "Selected Work & Case Studies | Technavia Technology",
  },
  description:
    "Inspect SEO & Website Development case studies (Seravolve, TGmedia, CosmoSolar) plus live builds including Express Glow Car Wash.",
  alternates: {
    canonical: "https://technaviatechnology.com/results",
  },
  openGraph: {
    title: "Selected Work & Case Studies — SEO & Website Development | Technavia Technology",
    description:
      "Inspect June–Oct 2026 Before/After Ahrefs SEO proof alongside live website builds (Seravolve, TGmedia, CosmoSolar, and Express Glow Car Wash).",
    url: "https://technaviatechnology.com/results",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — Selected Work & Case Studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Selected Work & Case Studies | Technavia Technology",
    description:
      "Inspect June–Oct 2026 Ahrefs SEO trajectories and live Website Development builds across Seravolve, TGmedia, CosmoSolar, and Express Glow Car Wash.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

export default function ResultsPage() {
  return (
    <div className="flex flex-col w-full">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Results", item: "/results" },
        ]}
      />
      <PortfolioItemListJsonLd
        pageUrl="https://technaviatechnology.com/results"
        name="Selected Work & Case Studies | Technavia Technology"
        description="Selected SEO and Website Development case studies plus additional live website builds by Technavia Technology."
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
      {/* Page Hero */}
      <SubpageHero
        pageName="SELECTED WORK"
        titleLine1="Real websites,"
        titleLine2="built for visibility."
        highlightLine2={true}
        subtitle="Inspect live builds and demonstration concepts across Search Growth (SEO, AEO & GEO), conversion-focused Website Development, and practical automation workflows."
        primaryCta={{ label: "Discuss Your Growth Goals", href: "/services/seo#service-book" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
        backgroundImage="/images/case-studies/tools_architecture.webp"
        wireframeNumber="06"
        statusPills={[
          { text: "SEARCH GROWTH FIRST", variant: "brass" },
          { text: "PRODUCTION & DEMO BUILDS", variant: "ghost" },
          { text: "CLEAR DELIVERABLES", variant: "outline" },
          { text: "PRACTICAL EXECUTION", variant: "ghost" },
        ]}
      />

      {/* Results Grid List with Interactive Preview */}
      <section className="py-24 px-6 md:px-8 lg:px-14 max-w-[1280px] mx-auto w-full flex flex-col gap-12">
        <div className="flex flex-col gap-3">
          <SectionLabel>SELECTED PROJECTS &amp; DEMOS</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-tight font-semibold text-white">
            Inspect layout quality across live production websites and concept builds.
          </h2>
        </div>

        <ResultsGridWithPreview />
      </section>

      {/* Before / After Ahrefs SEO Proof */}
      <SeoBeforeAfterProof />

      {/* Reviews Section */}
      <ReviewsSection />

      {/* Book Section */}
      <BookSection />
    </div>
  );
}
