import React from "react";
import { Metadata } from "next";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { CaseStudiesExplorer } from "@/components/results/CaseStudiesExplorer";
import { BookSection } from "@/components/sections/BookSection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Case Studies — SEO Rankings, AI Visibility & Conversion ROI",
  description:
    "Explore Technavia Technology case studies across SEO & AI Search Visibility, fast conversion Web Development, and Custom B2B AI Automations.",
  alternates: {
    canonical: "https://technaviatechnology.com/case-studies",
  },
  openGraph: {
    title: "Case Studies — SEO Rankings, AI Visibility & ROI | Technavia Technology",
    description:
      "Deep-dive revenue and ranking breakdowns across SEO & AI Search, Web Development, and AI Automations.",
    url: "https://technaviatechnology.com/case-studies",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — Verified Case Studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies — SEO & AI Visibility ROI | Technavia Technology",
    description:
      "Verified ranking, AI search, and revenue growth breakdowns from Technavia Technology.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

export default function CaseStudiesPage() {
  return (
    <div className="flex flex-col w-full bg-[#0B0D10] text-[#F8F8F5]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Results", item: "/results" },
          { name: "Case Studies", item: "/case-studies" },
        ]}
      />

      <SubpageHero
        pageName="CASE STUDIES"
        parentCrumb={{ label: "Results", href: "/results" }}
        titleLine1="Real ranking &amp; revenue"
        titleLine2="breakdowns."
        highlightLine2={true}
        subtitle="Filter by service to inspect how Technavia Technology turns invisible websites into #1 Google & ChatGPT recommendations, fast storefronts, and 42-second lead pipelines."
        primaryCta={{ label: "Get Free 5-Min Audit", href: "/services/seo#service-book" }}
        secondaryCta={{ label: "Explore Live Portfolio", href: "/portfolio" }}
        backgroundImage="/images/brand/seo-visibility-hud.webp"
        wireframeNumber="05"
        statusPills={[
          { text: "SEO & AI SEARCH", variant: "brass" },
          { text: "WEB CONVERSION", variant: "ghost" },
          { text: "B2B AUTOMATIONS", variant: "outline" },
        ]}
      />

      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14 max-w-[1280px] mx-auto w-full">
        <CaseStudiesExplorer />
      </section>

      <BookSection />
    </div>
  );
}
