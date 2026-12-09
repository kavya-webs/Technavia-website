import React from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { WhyTechnavia } from "@/components/sections/WhyTechnavia";
import { WorksWithStrip } from "@/components/sections/WorksWithStrip";
import { WorkflowsAccordion } from "@/components/sections/WorkflowsAccordion";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WebPageJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: {
    absolute: "Technavia Technology | SEO, AEO, GEO & Websites",
  },
  description:
    "Technavia helps businesses rank on Google, clarify AI answers (AEO & GEO), improve website conversion, and automate lead workflows.",
  alternates: {
    canonical: "https://technaviatechnology.com",
  },
  openGraph: {
    title: "Technavia Technology | Search Growth, Websites & AI Automation",
    description:
      "Monthly Search Growth Partnerships (SEO, AEO & GEO) supported by conversion-focused Website Development and practical AI & Workflow Automation.",
    url: "https://technaviatechnology.com",
    siteName: "Technavia Technology",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology | Search Growth, Websites & AI Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technavia Technology | Search Growth, Websites & AI Automation",
    description:
      "Monthly Search Growth Partnerships (SEO, AEO & GEO) plus separately scoped Website Development and AI & Workflow Automation.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

// Dynamically imported below-the-fold sections (Full SSR preserved for SEO / LLM crawlers)
const ToolsStack = dynamic(() => import("@/components/sections/ToolsStack").then(mod => mod.ToolsStack), { ssr: true });
const IndustriesSection = dynamic(() => import("@/components/sections/IndustriesSection").then(mod => mod.IndustriesSection), { ssr: true });
const ResultsSection = dynamic(() => import("@/components/sections/ResultsSection").then(mod => mod.ResultsSection), { ssr: true });
const SeoBeforeAfterProof = dynamic(() => import("@/components/sections/SeoBeforeAfterProof").then(mod => mod.SeoBeforeAfterProof), { ssr: true });
const NightLog = dynamic(() => import("@/components/sections/NightLog").then(mod => mod.NightLog), { ssr: true });
const ReviewsSection = dynamic(() => import("@/components/sections/ReviewsSection").then(mod => mod.ReviewsSection), { ssr: true });
const InsightsGrid = dynamic(() => import("@/components/sections/InsightsGrid").then(mod => mod.InsightsGrid), { ssr: true });
const FaqSection = dynamic(() => import("@/components/sections/FaqSection").then(mod => mod.FaqSection), { ssr: true });
const BookSection = dynamic(() => import("@/components/sections/BookSection").then(mod => mod.BookSection), { ssr: true });

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <WebPageJsonLd
        url="https://technaviatechnology.com"
        name="Technavia Technology | Search Growth, Websites & AI Automation"
        description="Technavia Technology helps businesses get found in Google search, earn trust in AI answers (AEO & GEO), improve website conversion, and streamline lead workflows."
      />
      <Hero />
      <WhyTechnavia />
      <WorksWithStrip />
      <WorkflowsAccordion />
      <ProcessSection />
      <ToolsStack />
      <IndustriesSection />
      <ResultsSection />
      <SeoBeforeAfterProof />
      <NightLog />
      <ReviewsSection />
      <InsightsGrid />
      <FaqSection />
      <BookSection />
    </div>
  );
}
