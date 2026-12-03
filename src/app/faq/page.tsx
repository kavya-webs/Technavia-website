import React from "react";
import { Metadata } from "next";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { FaqKnowledgeHub } from "@/components/sections/FaqKnowledgeHub";
import { BookSection } from "@/components/sections/BookSection";
import { FaqJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { FAQ_CLUSTERS, ALL_FAQS, faqAnswerToPlainText } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (55 Answers) — SEO, AEO, GEO & Web",
  description:
    "55 plain-English answers about Technavia Technology's Search Growth Partnership (SEO, AEO & GEO), Website Development, and AI & Workflow Automation.",
  alternates: {
    canonical: "https://technaviatechnology.com/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions (55 Answers) — SEO, AEO, GEO & Web | Technavia Technology",
    description:
      "55 plain-English answers about Technavia Technology's Search Growth Partnership (SEO, AEO & GEO), Website Development, and AI & Workflow Automation.",
    url: "https://technaviatechnology.com/faq",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — 55-Question Search Growth & Web FAQ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions (55 Answers) — SEO, AEO, GEO & Web | Technavia Technology",
    description:
      "55 plain-English answers about Technavia Technology's Search Growth Partnership (SEO, AEO & GEO), Website Development, and AI & Workflow Automation.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

export default function FaqPage() {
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
        subtitle="55 plain-English answers on our Search Growth Partnership (SEO, AEO & GEO), Website Development & Optimization, and AI & Workflow Automation."
        backgroundImage="/images/office/faq-studio.webp"
        wireframeNumber="55"
        statusPills={[
          { text: "55 COMMON QUESTIONS", variant: "brass" },
          { text: "5 TOPIC CLUSTERS", variant: "ghost" },
          { text: "PLAIN ENGLISH", variant: "outline" },
        ]}
        primaryCta={{ label: "DISCUSS YOUR GOALS", href: "/book" }}
        secondaryCta={{ label: "EMAIL TECHNAVIA", href: "mailto:inquiry@technaviatechnology.com" }}
      />

      {/* Interactive 55-Question AEO / GEO Knowledge Hub */}
      <FaqKnowledgeHub clusters={FAQ_CLUSTERS} />

      {/* Book Call Section */}
      <BookSection />
    </div>
  );
}
