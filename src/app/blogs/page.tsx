import React from "react";
import { Metadata } from "next";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { BookSection } from "@/components/sections/BookSection";
import { BlogExplorer } from "@/components/sections/BlogExplorer";
import { BreadcrumbJsonLd, WebPageJsonLd } from "@/components/seo/JsonLd";
import { ARTICLES } from "@/lib/data";

export const metadata: Metadata = {
  title: {
    absolute: "SEO, AEO & AI Visibility Articles | Technavia",
  },
  description:
    "Plain-English guides and articles on SEO and AI visibility, Answer Engine Optimization (AEO), GEO, core web vitals, and workflow automation.",
  alternates: {
    canonical: "https://technaviatechnology.com/blogs",
  },
  openGraph: {
    title: "Insights — Practical Guides on SEO, AEO, GEO & Websites",
    description:
      "Plain-English guides from Technavia Technology on Google SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), websites, and workflow automation.",
    url: "https://technaviatechnology.com/blogs",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — Insights on SEO, AEO, GEO & Websites",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Insights — Practical Guides on SEO, AEO, GEO & Websites",
    description:
      "Plain-English guides from Technavia Technology on Google SEO, AEO, GEO, website clarity, and practical workflow automation.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

export default function BlogsPage() {
  return (
    <div className="flex flex-col w-full bg-[#0B0D10] text-[#F8F8F5]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Insights", item: "/blogs" },
        ]}
      />
      <WebPageJsonLd
        url="https://technaviatechnology.com/blogs"
        name="SEO, AEO & AI Visibility Articles | Technavia"
        description="Plain-English guides and articles on SEO and AI visibility, Answer Engine Optimization (AEO), GEO, core web vitals, and workflow automation."
        pageType="CollectionPage"
      />
      {/* Hero Header with Background Photography & Visual Parity */}
      <SubpageHero
        pageName="INSIGHTS"
        titleLine1="Practical guides on search,"
        titleLine2="websites & AI visibility."
        highlightLine2={true}
        subtitle="Plain-English insights from Technavia on Google SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), conversion-focused websites, and practical workflow automation."
        backgroundImage="/images/office/seo-studio.webp"
        wireframeNumber="04"
        badgeText="PRACTICAL GUIDES"
        statusPills={[
          { text: `${ARTICLES.length} GUIDES PUBLISHED`, variant: "brass" },
          { text: "SEO · AEO · GEO", variant: "ghost" },
        ]}
        primaryCta={{ label: "Discuss Your Growth Goals", href: "/book" }}
        secondaryCta={{ label: "Explore services", href: "/services" }}
      />

      {/* Interactive Blogs Explorer Section (Search, Filter, Sort, Grid) */}
      <section className="py-16 md:py-24 px-6 md:px-8 lg:px-14 max-w-[1280px] mx-auto w-full">
        <BlogExplorer articles={ARTICLES} />
      </section>

      {/* Bottom Conversion Section */}
      <BookSection />
    </div>
  );
}
