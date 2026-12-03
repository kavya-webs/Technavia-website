import React from "react";
import { Metadata } from "next";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { CaseStudiesExplorer } from "@/components/results/CaseStudiesExplorer";
import { BookSection } from "@/components/sections/BookSection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Case Studies — SEO, AEO, GEO & Website Growth Work",
  description:
    "Inspect selected project breakdowns from Technavia Technology across Search Growth Partnerships (SEO, AEO & GEO), Website Development, and AI & Workflow Automation.",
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
        parentCrumb={{ label: "Selected Work", href: "/results" }}
        titleLine1="Practical project"
        titleLine2="breakdowns."
        highlightLine2={true}
        subtitle="Filter by capability to see how Technavia Technology approaches search visibility, clear website structure, and reliable enquiry handling across live projects and concept builds."
        primaryCta={{ label: "Discuss Your Growth Goals", href: "/services/seo#service-book" }}
        secondaryCta={{ label: "Explore Portfolio", href: "/portfolio" }}
        backgroundImage="/images/office/seo-studio.webp"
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
