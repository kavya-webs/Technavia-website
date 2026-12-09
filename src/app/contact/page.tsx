import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { BreadcrumbJsonLd, WebPageJsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Technavia Technology | Discuss Growth",
  },
  description:
    "Write to Technavia in Surat, India to discuss Search Growth (SEO, AEO & GEO), Website Development, or workflow automation.",
  alternates: {
    canonical: "https://technaviatechnology.com/contact",
  },
  openGraph: {
    title: "Contact Technavia Technology — Discuss Your Growth Goals",
    description:
      "Write directly to Technavia Technology in Surat, Gujarat, India. Discuss monthly SEO, AEO & GEO growth, Website Development, or workflow automation.",
    url: "https://technaviatechnology.com/contact",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Contact Technavia Technology — Search Growth, Websites & AI Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Technavia Technology — Discuss Your Growth Goals",
    description:
      "Write directly to Technavia Technology in Surat, Gujarat, India. Discuss Search Growth Partnerships, websites, or AI automation.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full bg-[#0B0D10] text-[#F8F8F5]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Contact", item: "/contact" },
        ]}
      />
      <WebPageJsonLd
        url="https://technaviatechnology.com/contact"
        name="Contact Technavia Technology | Discuss Growth"
        description="Write directly to Technavia Technology in Surat, India to discuss Search Growth Partnerships (SEO, AEO & GEO), Website Development, or automation."
        pageType="ContactPage"
      />
      {/* Subpage Hero with Photographic Background & Split-Line Animation */}
      <SubpageHero
        pageName="Contact"
        parentCrumb={{ label: "Company", href: "/about" }}
        titleLine1="Start a real"
        titleLine2="conversation."
        subtitle="Write directly to Technavia Technology in Surat, India. Tell us where your search visibility, website, or lead handling needs support—no automated sales sequences or layers."
        backgroundImage="/images/office/consultation-boardroom.webp"
        wireframeNumber="24"
        statusPills={[
          { text: "DIRECT GROWTH DESK", variant: "brass" },
          { text: "INDIA & INTERNATIONAL CLIENTS", variant: "ghost" },
          { text: "SEARCH · WEB · AI AUTOMATION", variant: "outline" },
        ]}
      />

      {/* Main Content Area: Left Details Card & Right Upgraded Glassmorphic Form */}
      <section className="py-20 md:py-28 px-6 md:px-8 lg:px-14 max-w-[1280px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Information Cards */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Fast-Moving Buyers Shortcut Card */}
          <div className="p-7 sm:p-8 rounded-3xl bg-gradient-to-br from-[#14161A] to-[#0E1116] border border-[#D4F542]/40 flex flex-col gap-4 shadow-[0_0_30px_rgba(212,245,66,0.12)]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4F542] shadow-[0_0_10px_#D4F542] animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold">
                Ready to review your priorities?
              </span>
            </div>
            <p className="text-sm text-white/80 leading-relaxed font-sans">
              Share your business goals, target market, and optional website URL so we can recommend the right starting scope across Search Growth, Website Development, or AI Automation.
            </p>
            <Link
              href="/book"
              className="mt-1 inline-flex items-center justify-between px-5 py-3 rounded-full bg-[#D4F542] hover:bg-[#c3e634] text-black font-tight font-semibold text-xs tracking-wider uppercase transition-all shadow-[0_0_16px_rgba(212,245,66,0.25)]"
            >
              <span>Discuss Your Growth Goals</span>
              <span className="font-bold">→</span>
            </Link>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950/80 border border-white/[0.12] backdrop-blur-xl flex flex-col gap-7 shadow-[0_16px_40px_rgba(0,0,0,0.6)]">
            {/* Direct Email */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#D4F542] shadow-[0_0_8px_#D4F542]" />
                <span className="text-xs font-mono text-white/50 uppercase tracking-widest">
                  Direct Line
                </span>
              </div>
              <a
                href="mailto:inquiry@technaviatechnology.com"
                className="text-lg sm:text-xl font-tight font-semibold text-white hover:text-[#D4F542] transition-colors break-all sm:break-normal"
              >
                inquiry@technaviatechnology.com
              </a>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm font-mono">
                <a
                  href="tel:+917048617190"
                  className="text-white/80 hover:text-[#D4F542] transition-colors whitespace-nowrap"
                >
                  +91 7048617190
                </a>
                <span className="text-white/25">·</span>
                <a
                  href="https://www.instagram.com/technavia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/75 hover:text-[#D4F542] transition-colors whitespace-nowrap"
                >
                  Instagram @technavia
                </a>
              </div>
            </div>

            {/* Headquarters & Service Area */}
            <div className="pt-6 border-t border-white/[0.08]">
              <span className="text-xs font-mono text-white/50 uppercase tracking-widest block mb-2">
                Headquarters & Coverage
              </span>
              <div className="text-base text-white/90 font-medium">Surat, Gujarat, India (IST / UTC+5:30)</div>
              <div className="text-xs font-sans text-white/65 mt-1 leading-relaxed">
                Serving businesses across India and international markets—including North America, Europe, and the Middle East.
              </div>
              <div className="text-xs font-mono text-[#D4F542] mt-2 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4F542]" />
                <span>Direct email, phone &amp; WhatsApp coordination</span>
              </div>
            </div>

            {/* How We Respond */}
            <div className="pt-6 border-t border-white/[0.08]">
              <span className="text-xs font-mono text-white/50 uppercase tracking-widest block mb-2">
                What Happens Next
              </span>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
                Every enquiry is reviewed directly against your website, market competition, and priorities—so you get an honest assessment of what makes commercial sense before any commitment.
              </p>
            </div>

            {/* Existing Client Note */}
            <div className="pt-6 border-t border-white/[0.08] p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <span className="text-[11px] font-mono text-[#D4F542] uppercase tracking-wider block mb-1 font-semibold">
                Ongoing Partnership Clients
              </span>
              <p className="text-xs text-white/60 leading-relaxed font-sans">
                Reach out through your active project channel or email us directly for priority Search Growth, website, or workflow updates.
              </p>
            </div>
          </div>
        </div>

        {/* Right Glassmorphic Form Plate */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
