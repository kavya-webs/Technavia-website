import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Cookies Policy — Technical Data Usage",
  description:
    "Information on how Technavia Technology uses technical session cookies, anonymous analytics, and local storage to guarantee secure web engineering performance.",
  alternates: {
    canonical: "https://technaviatechnology.com/cookies",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function CookiesPage() {
  return (
    <div className="flex flex-col w-full pt-[100px]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Cookies Policy", item: "/cookies" },
        ]}
      />
      <section className="py-20 px-6 md:px-14 border-b border-white/[0.08] max-w-[900px] mx-auto w-full">
        <div className="flex items-center gap-2 text-xs font-mono text-white/50 mb-6 uppercase tracking-wider">
          <Link href="/" className="hover:text-white">Home</Link>
          <span>/</span>
          <span className="text-[#D4F542]">Legal</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-tight font-semibold text-[#F8F8F5] tracking-tight">
          Cookies Policy
        </h1>
        <p className="mt-4 text-xs font-mono text-white/50">LAST UPDATED: 15 DECEMBER 2026</p>
      </section>

      <article className="py-16 px-6 md:px-14 max-w-[900px] mx-auto w-full flex flex-col gap-6 text-sm text-white/70 leading-relaxed font-sans">
        <h2 className="text-xl font-tight font-semibold text-white">1. Essential Functional Storage</h2>
        <p>
          This website uses essential functional cookies and session storage strictly necessary to
          remember your navigation state, booking form selections, and smooth-scrolling behavior.
        </p>

        <h2 className="text-xl font-tight font-semibold text-white">2. Analytics, Behavioral Telemetry &amp; Advertising (GA4, Microsoft Clarity &amp; Meta Pixel)</h2>
        <p>
          We use three analytics and measurement tools on production pages to understand visitor
          navigation, improve usability, and evaluate marketing performance:
        </p>
        <ul className="list-disc pl-5 flex flex-col gap-2 text-white/70">
          <li>
            <strong className="text-white font-medium">Google Analytics 4 (by Google LLC):</strong>{" "}
            Measures aggregate page views, referral sources, device categories, and key conversion
            events (such as consultation enquiry submissions and contact channel clicks).
          </li>
          <li>
            <strong className="text-white font-medium">Microsoft Clarity (by Microsoft Corporation):</strong>{" "}
            Provides aggregated heatmaps, scroll depth, and session usability telemetry so we can spot
            layout friction. Form inputs (names, phone numbers, emails, and URLs) are masked on the
            page so sensitive contact details are excluded from visual session replays.
          </li>
          <li>
            <strong className="text-white font-medium">Meta Pixel (by Meta Platforms, Inc.):</strong>{" "}
            Measures page views and evaluates the effectiveness of announcements across Meta services.
          </li>
        </ul>

        <h2 className="text-xl font-tight font-semibold text-white">3. Managing Your Preferences &amp; Opt-Out</h2>
        <p>
          You can block, clear, or restrict third-party cookies anytime through your browser
          settings. You can also opt out of Google Analytics via the{" "}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D4F542] hover:underline"
          >
            Google Analytics Opt-Out Add-On
          </a>
          , manage personalized Microsoft privacy controls in the{" "}
          <a
            href="https://privacy.microsoft.com/en-us/privacystatement"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D4F542] hover:underline"
          >
            Microsoft Privacy Statement
          </a>
          , review ad settings directly in{" "}
          <a
            href="https://www.facebook.com/adpreferences/ad_settings"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D4F542] hover:underline"
          >
            Meta Ad Settings
          </a>
          , or email{" "}
          <a
            href="mailto:inquiry@technaviatechnology.com"
            className="text-[#D4F542] hover:underline"
          >
            inquiry@technaviatechnology.com
          </a>{" "}
          with any privacy questions.
        </p>
      </article>
    </div>
  );
}
