import React, { Suspense } from "react";
import { Metadata } from "next";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { CaseStudiesExplorer } from "@/components/results/CaseStudiesExplorer";
import { BookSection } from "@/components/sections/BookSection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Case Studies — SEO & Website Development Results",
  description:
    "Inspect Technavia Technology's SEO and Website Development case studies across Seravolve (Web + SEO), TGmedia (Web + SEO), and CosmoSolar (Website Development).",
  alternates: {
    canonical: "https://technaviatechnology.com/case-studies",
  },
  openGraph: {
    title: "Case Studies — SEO & Website Development | Technavia Technology",
    description:
      "Filter by SEO or Website Development to inspect documented June–Oct 2026 Ahrefs growth and live build telemetry across Seravolve, TGmedia, and CosmoSolar.",
    url: "https://technaviatechnology.com/case-studies",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — SEO & Website Development Case Studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies — SEO & Website Development | Technavia Technology",
    description:
      "Verified Ahrefs before-and-after SEO proof and live Website Development case studies from Technavia Technology.",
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
        titleLine1="Real client journeys,"
        titleLine2="from zero to traction."
        highlightLine2={true}
        subtitle="Filter by SEO or Website Development to inspect documented Ahrefs before-and-after growth (June – Oct 2026) and live production performance telemetry."
        primaryCta={{ label: "Discuss Your Growth Goals", href: "/services/seo#service-book" }}
        secondaryCta={{ label: "Explore Portfolio", href: "/portfolio" }}
        backgroundImage="/images/office/seo-studio.webp"
        wireframeNumber="05"
        statusPills={[
          { text: "SEO CASE STUDIES", variant: "brass" },
          { text: "WEBSITE DEVELOPMENT", variant: "ghost" },
          { text: "AHREFS BEFORE / AFTER", variant: "outline" },
        ]}
      />

      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14 max-w-[1280px] mx-auto w-full">
        <Suspense fallback={null}>
          <CaseStudiesExplorer />
        </Suspense>
      </section>

      <BookSection />
    </div>
  );
}
