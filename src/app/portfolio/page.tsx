import React from "react";
import { Metadata } from "next";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { PortfolioShowcase } from "@/components/results/PortfolioShowcase";
import { BookSection } from "@/components/sections/BookSection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Portfolio — Live Websites, Stores & Interactive Systems",
  description:
    "Browse live production websites, D2C stores, and interactive growth platforms built by Technavia Technology.",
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

      <SubpageHero
        pageName="PORTFOLIO"
        parentCrumb={{ label: "Results", href: "/results" }}
        titleLine1="Live websites,"
        titleLine2="built to convert."
        highlightLine2={true}
        subtitle="Open any live site below to test mobile speed and conversion clarity yourself—or request a private walkthrough of upcoming SEO & web builds."
        primaryCta={{ label: "Get Free 5-Min Audit", href: "/services/seo#service-book" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
        backgroundImage="/images/brand/web-architecture-hud.webp"
        wireframeNumber="03"
        statusPills={[
          { text: "LIVE PRODUCTION BUILDS", variant: "brass" },
          { text: "< 1.0S MOBILE LOAD", variant: "ghost" },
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
