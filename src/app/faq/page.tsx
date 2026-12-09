import React from "react";
import { Metadata } from "next";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { FaqKnowledgeHub } from "@/components/sections/FaqKnowledgeHub";
import { BookSection } from "@/components/sections/BookSection";
import { FaqJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { FAQ_CLUSTERS, ALL_FAQS, faqAnswerToPlainText } from "@/data/faqs";

export const metadata: Metadata = {
  title: {
    absolute: "SEO, AEO, GEO & Website FAQs | Technavia Technology",
  },
  description:
    "Plain-English answers on SEO, AEO & GEO search visibility, AI audits, Website Development, Pricing, and AI Workflow Automation.",
  alternates: {
    canonical: "https://technaviatechnology.com/faq",
  },
  openGraph: {
    title: "SEO, AEO, GEO & Website FAQs | Technavia Technology",
    description:
      "Plain-English answers on Search Growth (SEO, AEO & GEO), AI search visibility audits, Website Development, Pricing, and AI Workflow Automation.",
    url: "https://technaviatechnology.com/faq",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — Search Growth, AI Visibility & Web FAQ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO, AEO, GEO & Website FAQs | Technavia Technology",
    description:
      "Plain-English answers on Search Growth (SEO, AEO & GEO), AI search visibility audits, Website Development, and AI Automation.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

export default function FaqPage() {
  const faqCount = ALL_FAQS.length;

  return (
    <div className="flex flex-col w-full">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "FAQ", item: "/faq" },
        ]}
      />
      <FaqJsonLd
        pageUrl="https://technaviatechnology.com/faq"
        faqs={ALL_FAQS.map((f) => ({
          question: f.question,
          answer: faqAnswerToPlainText(f.answer),
        }))}
      />
      {/* Subpage Hero with Photographic Background & Split-Line Animation (headingTag="p" so Knowledge Hub owns single semantic H1) */}
      <SubpageHero
        pageName="FAQ"
        headingTag="p"
        titleLine1="Straight answers,"
        titleLine2="before we talk."
        subtitle={`${faqCount} plain-English answers on our Search Growth Partnership (SEO, AEO & GEO), AI search visibility audits, Website Development & Optimization, and AI Automation.`}
        backgroundImage="/images/office/faq-studio.webp"
        wireframeNumber={String(faqCount)}
        statusPills={[
          { text: `${faqCount} COMMON QUESTIONS`, variant: "brass" },
          { text: "5 TOPIC CLUSTERS", variant: "ghost" },
          { text: "PLAIN ENGLISH", variant: "outline" },
        ]}
        primaryCta={{ label: "DISCUSS YOUR GOALS", href: "/book" }}
        secondaryCta={{ label: "VIEW PRICING PLANS", href: "/pricing" }}
      />

      {/* Interactive 55-Question AEO / GEO Knowledge Hub */}
      <FaqKnowledgeHub clusters={FAQ_CLUSTERS} />

      {/* Book Call Section */}
      <BookSection />
    </div>
  );
}
