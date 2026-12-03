"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, ExternalLink, Plus, Minus, ArrowRight } from "lucide-react";
import type { ResultItem, FaqItem, ArticleItem } from "@/lib/data";

const VERIFIED_DIRECTORIES = [
  { name: "Clutch", href: "https://clutch.co/profile/technavia-technology" },
  { name: "GoodFirms", href: "https://www.goodfirms.co/company/technavia-technology" },
  { name: "Crunchbase", href: "https://www.crunchbase.com/organization/technavia-b25e" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/technavia-technology/" },
];

export function CaseStudyTrustSection({
  currentCategory,
  otherResults,
  companionResult,
  faqs,
  articles,
}: {
  currentCategory: ResultItem["category"];
  otherResults: ResultItem[];
  companionResult?: ResultItem;
  faqs: FaqItem[];
  articles: ArticleItem[];
}) {
  const [openFaq, setOpenFaq] = useState<number>(0);

  const suggestedResults: Array<{ item: ResultItem; relationLabel: string }> = [
    ...otherResults.map((item) => ({
      item,
      relationLabel: `Related · ${item.category}`,
    })),
    ...(companionResult && otherResults.length < 2
      ? [
          {
            item: companionResult,
            relationLabel: `Companion · ${companionResult.category}`,
          },
        ]
      : []),
  ];

  return (
    <section className="py-16 md:py-24 px-6 md:px-14 max-w-[1280px] mx-auto w-full flex flex-col gap-16 border-t border-white/[0.08]">
      {/* 1. Principles & Client Ownership */}
      <div className="rounded-3xl bg-[#14161A] border border-white/[0.1] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-xl">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>TECHNAVIA STANDARDS &amp; PROFILES</span>
          </div>
          <p className="text-sm text-white/75 font-sans leading-relaxed">
            Every engagement is built around 100% client ownership of domains, code, content, and workflows—with clear scoping and public profiles you can inspect independently.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {VERIFIED_DIRECTORIES.map((dir) => (
            <a
              key={dir.name}
              href={dir.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-[#0B0D10] border border-white/[0.12] hover:border-[#D4F542]/60 text-xs font-mono text-white/85 hover:text-[#D4F542] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>{dir.name}</span>
              <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      {/* 2. Related Case Studies by Category */}
      <div className="flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold block mb-2">
              RELATED {currentCategory} CASE STUDIES
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold text-[#F8F8F5] tracking-tight">
              More case studies in {currentCategory === "SEO" ? "SEO & Search Growth" : "Website Development"}
            </h2>
          </div>
          <Link
            href={`/case-studies?category=${encodeURIComponent(currentCategory)}`}
            className="text-xs font-mono text-[#D4F542] hover:underline uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            <span>Filter All {currentCategory} Studies</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {suggestedResults.map(({ item, relationLabel }) => {
            const isSeo = item.category === "SEO";
            return (
              <Link
                key={item.id}
                href={`/results/${item.id}`}
                className="group rounded-3xl bg-[#14161A] border border-white/[0.1] hover:border-[#D4F542]/50 overflow-hidden flex flex-col justify-between transition-all shadow-xl"
              >
                <div
                  className={`relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] ${
                    isSeo ? "bg-[#F7F8FA]" : "bg-zinc-900"
                  }`}
                >
                  <Image
                    src={item.previewImg}
                    alt={`${item.client} ${item.category} Case Study`}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    loading="lazy"
                    decoding="async"
                    className={
                      isSeo
                        ? "object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                        : "object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    }
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14161A]/85 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full border text-[10.5px] font-mono font-bold uppercase tracking-wider ${
                        isSeo
                          ? "bg-[#D4F542] text-[#0B0D10] border-[#D4F542]"
                          : "bg-[#0B0D10]/90 text-[#7DD3FC] border-[#38BDF8]/50"
                      }`}
                    >
                      {item.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#0B0D10]/85 border border-white/[0.12] text-[10px] font-mono text-white/80 uppercase tracking-wider">
                      {relationLabel}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col gap-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-2xl font-tight font-bold text-[#F8F8F5] group-hover:text-[#D4F542] transition-colors">
                      {item.client}
                    </h3>
                    <span className="font-mono text-xs sm:text-sm font-bold text-[#D4F542] shrink-0 text-right">
                      {item.metric} · {item.metricSub}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#A8B0BC] font-sans leading-relaxed">
                    {item.headline}
                  </p>
                  <span className="pt-2 text-xs font-mono text-white/80 group-hover:text-[#D4F542] inline-flex items-center gap-1.5 transition-colors">
                    <span>Inspect {item.category} Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 3. Case-Specific Objections (FAQs) + Related Engineering Blueprints */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4 border-t border-white/[0.08]">
        {/* Left: Focused FAQs */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold block mb-1.5">
              BUYER QUESTIONS
            </span>
            <h2 className="text-2xl sm:text-3xl font-tight font-semibold text-[#F8F8F5] tracking-tight">
              Common questions before starting
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.num} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-tight font-semibold text-[#F8F8F5]">
                      {faq.question}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#D4F542] text-[#0B0D10]"
                          : "bg-white/[0.06] text-white/75"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-xs sm:text-sm text-[#A8B0BC] font-sans leading-relaxed pr-6">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Related Guides */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold block mb-1.5">
              RELATED GUIDES
            </span>
            <h2 className="text-2xl sm:text-3xl font-tight font-semibold text-[#F8F8F5] tracking-tight">
              Practical deep dives
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {articles.map((post) => (
              <Link
                key={post.slug}
                href={`/blogs/${post.slug}`}
                className="group p-4 rounded-2xl bg-[#14161A] border border-white/[0.1] hover:border-[#D4F542]/45 flex items-center gap-4 transition-all"
              >
                <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-white/[0.08] bg-zinc-900">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="80px"
                    loading="lazy"
                    decoding="async"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <span className="text-[10.5px] font-mono text-[#D4F542] uppercase tracking-wider">
                    {post.type} · {post.readTime}
                  </span>
                  <h3 className="text-sm sm:text-base font-tight font-semibold text-[#F8F8F5] group-hover:text-[#D4F542] leading-snug transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <span className="text-[11px] font-mono text-white/60 group-hover:text-white transition-colors">
                    Read guide →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
