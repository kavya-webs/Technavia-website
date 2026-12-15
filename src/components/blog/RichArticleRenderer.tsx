import React from "react";
import Link from "next/link";
import { BookOpen, CheckCircle2, ExternalLink, Info, AlertTriangle } from "lucide-react";
import type { ArticleItem } from "@/lib/data";
import { Button } from "@/components/ui/Button";

const CATEGORY_SERVICE_MAP: Record<
  string,
  { href: string; badge: string; label: string; summary: string }
> = {
  "Web Engineering": {
    href: "/services/web-development",
    badge: "WEB DEVELOPMENT · SUPPORTING SERVICE",
    label: "Explore Website Development & Optimization →",
    summary:
      "Fast, mobile-usable storefronts and B2B websites engineered to convert traffic cleanly and support strong SEO fundamentals.",
  },
  "AI Visibility": {
    href: "/services/seo",
    badge: "SEARCH GROWTH PARTNERSHIP · FLAGSHIP",
    label: "Explore Monthly Search Growth (SEO, AEO & GEO) →",
    summary:
      "Strengthen Google organic rankings and clarity across AI search experiences with a scoped monthly Search Growth Partnership.",
  },
  "AI Automations": {
    href: "/services/ai-automations",
    badge: "AI & WORKFLOW AUTOMATION · PROJECT SERVICE",
    label: "Explore AI & Workflow Automation →",
    summary:
      "Connect inbound enquiries, team alerts, and CRM records cleanly without fragile manual copy-pasting.",
  },
};

function renderRichInlineText(text: string, allowOuterFormat = true): React.ReactNode {
  const tokenRegex = allowOuterFormat
    ? /(\[[^\]]+\]\(\/[a-zA-Z0-9\-\/#?=&]+\)|\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`)/g
    : /(\[[^\]]+\]\(\/[a-zA-Z0-9\-\/#?=&]+\)|`[^`]+`)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    const linkMatch = /^\[([^\]]+)\]\((\/[a-zA-Z0-9\-\/#?=&]+)\)$/.exec(part);
    if (linkMatch) {
      return (
        <Link
          key={idx}
          href={linkMatch[2]}
          className="text-[#D4F542] underline decoration-[#D4F542]/40 underline-offset-4 hover:text-white transition-colors"
        >
          {linkMatch[1]}
        </Link>
      );
    }
    if (allowOuterFormat) {
      const boldMatch = /^\*\*([^*]+)\*\*$/.exec(part);
      if (boldMatch) {
        return (
          <strong key={idx} className="font-semibold text-[#F8F8F5]">
            {renderRichInlineText(boldMatch[1], false)}
          </strong>
        );
      }
      const italicMatch = /^\*([^*\s][^*]*)\*$/.exec(part);
      if (italicMatch) {
        return (
          <em key={idx} className="italic text-white/75">
            {renderRichInlineText(italicMatch[1], false)}
          </em>
        );
      }
    }
    const codeMatch = /^`([^`]+)`$/.exec(part);
    if (codeMatch) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-white/[0.08] text-[#D4F542] font-mono text-[0.88em] [overflow-wrap:anywhere] break-words"
        >
          {codeMatch[1]}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function RichArticleRenderer({
  post,
  relatedArticles,
  isDraft = false,
}: {
  post: ArticleItem;
  relatedArticles: ArticleItem[];
  isDraft?: boolean;
}) {
  const serviceMatch =
    CATEGORY_SERVICE_MAP[post.category] || CATEGORY_SERVICE_MAP["AI Visibility"];
  const hasRichSections = Array.isArray(post.sections) && post.sections.length > 0;
  const showToc = hasRichSections && (post.sections?.length ?? 0) >= 3;

  return (
    <>
      {isDraft && (
        <div className="max-w-[1000px] mx-auto w-full px-6 md:px-8 lg:px-14 pt-6">
          <div className="px-4 py-3 rounded-2xl bg-amber-400/10 border border-amber-400/35 text-xs font-mono text-amber-200 flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold uppercase tracking-wider">
              DRAFT PREVIEW · NOINDEX / NOT IN SITEMAP OR PUBLIC INSIGHTS
            </span>
            <span className="text-amber-200/75">
              Requires owner approval to publish to live /blogs
            </span>
          </div>
        </div>
      )}

      {/* Header & Meta */}
      <section className="py-16 md:py-24 px-6 md:px-8 lg:px-14 border-b border-white/[0.08] max-w-[1000px] mx-auto w-full">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50 mb-6 uppercase tracking-wider"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/blogs" className="hover:text-white transition-colors">
            Insights
          </Link>
          <span>/</span>
          <Link
            href={
              post.category === "AI Visibility"
                ? "/services/seo"
                : post.category === "AI Automations"
                ? "/services/ai-automations"
                : "/services/web-development"
            }
            className="text-[#D4F542] hover:underline"
          >
            {post.category}
          </Link>
        </nav>

        {/* Badges & Dates */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-white/50 mb-6">
          <span className="px-3 py-1 rounded-full bg-[#D4F542] text-[#0B0D10] font-semibold">
            {post.category}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/[0.08] text-white/80">
            {post.type}
          </span>
          <span>·</span>
          <span>Published {post.date}</span>
          {post.lastUpdated && (
            <>
              <span>·</span>
              <span className="text-[#D4F542]">Updated {post.lastUpdated}</span>
            </>
          )}
          <span>·</span>
          <span>{post.readTime}</span>
        </div>

        {/* H1 */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-tight font-semibold text-[#F8F8F5] tracking-tight leading-[1.08]">
          {post.title}
        </h1>

        {post.subtitle && (
          <p className="mt-4 text-lg sm:text-xl font-tight font-medium text-[#D4F542]/90">
            {post.subtitle}
          </p>
        )}

        {/* Excerpt */}
        <p className="mt-5 text-lg sm:text-xl text-white/75 font-sans leading-relaxed">
          {post.excerpt}
        </p>

        {/* Author & Tags Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 mt-8 border-t border-white/[0.08]">
          <div className="flex items-center gap-3 text-xs font-mono">
            <div className="w-10 h-10 rounded-full bg-[#14161A] border border-[#D4F542]/50 text-[#D4F542] grid place-items-center font-bold text-sm shadow-[0_0_12px_rgba(212,245,66,0.2)]">
              TN
            </div>
            <div>
              <div className="font-semibold text-white">{post.author.name}</div>
              <div className="text-white/50">{post.author.role}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md bg-[#14161A] border border-white/[0.08] text-[11px] font-mono text-white/60"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cover Image */}
      <div className="max-w-[1000px] mx-auto w-full px-6 md:px-8 lg:px-14 pt-10">
        <div className="relative w-full h-[280px] sm:h-[400px] rounded-3xl overflow-hidden border border-white/[0.1] shadow-2xl bg-[#14161A]">
          <img
            src={post.coverImage}
            alt={post.coverImageAlt || post.title}
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent" />
        </div>
      </div>

      {/* Main Article Content */}
      <article className="py-14 px-6 md:px-8 lg:px-14 max-w-[880px] mx-auto w-full flex flex-col gap-8 text-base md:text-lg text-white/85 leading-relaxed font-sans">
        {/* Key Takeaways Box */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#14161A] border border-[#D4F542]/40 shadow-xl flex flex-col gap-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4F542]" />
            <span>KEY TAKEAWAYS</span>
          </div>
          {post.keyTakeaways && post.keyTakeaways.length > 0 ? (
            <ul className="flex flex-col gap-2.5 text-sm sm:text-base text-white/90 leading-relaxed">
              {post.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#D4F542] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">{renderRichInlineText(point)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans">
              {post.excerpt}
            </p>
          )}
        </div>

        {/* Table of Contents for Multi-Section Articles */}
        {showToc && post.sections && (
          <nav
            aria-label="Table of contents"
            className="p-5 sm:p-6 rounded-2xl bg-[#0E1116] border border-white/[0.08] flex flex-col gap-3"
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A8B0BC]">
              <BookOpen className="w-3.5 h-3.5 text-[#D4F542]" aria-hidden="true" />
              <span>IN THIS GUIDE</span>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm font-mono">
              {post.sections.map((sec, idx) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="text-white/75 hover:text-[#D4F542] transition-colors inline-flex items-baseline gap-2"
                  >
                    <span className="text-[#D4F542]/80">
                      {String(idx + 1).padStart(2, "0")}.
                    </span>
                    <span>{sec.heading}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Introduction / Legacy Paragraph Stream */}
        {post.content.length > 0 && (
          <div className="flex flex-col gap-5">
            {post.content.map((paragraph, idx) => (
              <p key={idx} className="text-white/85 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        )}

        {/* Rich Structured Editorial Sections (H2, H3, Tables, Charts, Callouts) */}
        {hasRichSections &&
          post.sections?.map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              className="scroll-mt-28 flex flex-col gap-5 pt-4 border-t border-white/[0.07]"
            >
              <h2 className="text-2xl sm:text-3xl font-tight font-semibold text-[#F8F8F5] tracking-tight leading-snug">
                {sec.heading}
              </h2>

              {sec.paragraphs.map((p, idx) => (
                <p key={idx} className="text-white/85 leading-relaxed">
                  {renderRichInlineText(p)}
                </p>
              ))}

              {sec.steps && sec.steps.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-1">
                  {sec.steps.map((st, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-4 sm:p-5 rounded-2xl bg-[#14161A] border border-white/[0.09] flex flex-col gap-2"
                    >
                      <div className="flex items-center gap-2 text-xs font-mono text-[#D4F542] uppercase tracking-wider font-semibold">
                        <span className="px-2 py-0.5 rounded-md bg-[#D4F542]/15 border border-[#D4F542]/30">
                          {st.step}
                        </span>
                      </div>
                      <div className="font-tight font-semibold text-base sm:text-lg text-[#F8F8F5]">
                        {st.title}
                      </div>
                      <p className="text-sm text-white/75 leading-relaxed">
                        {renderRichInlineText(st.detail)}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="flex flex-col gap-2.5 pl-1">
                  {sec.bullets.map((b, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-white/85 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4F542] shrink-0 mt-2.5" />
                      <span className="min-w-0">{renderRichInlineText(b)}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.subheadings?.map((sub, idx) => (
                <div key={idx} className="flex flex-col gap-3 pt-2">
                  <h3 className="text-xl font-tight font-semibold text-[#F8F8F5]">
                    {sub.heading}
                  </h3>
                  {sub.paragraphs.map((sp, spIdx) => (
                    <p key={spIdx} className="text-white/80 leading-relaxed">
                      {renderRichInlineText(sp)}
                    </p>
                  ))}
                  {sub.bullets && sub.bullets.length > 0 && (
                    <ul className="flex flex-col gap-2 pl-1 pt-1">
                      {sub.bullets.map((sb, sbIdx) => (
                        <li
                          key={sbIdx}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-white/80 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shrink-0 mt-2.5" />
                          <span>{renderRichInlineText(sb)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {sec.image && (
                <figure className="rounded-2xl bg-[#14161A] border border-white/[0.1] overflow-hidden shadow-xl">
                  <div className="w-full overflow-hidden bg-[#0E1116]">
                    <img
                      src={sec.image.src}
                      alt={sec.image.alt}
                      loading="lazy"
                      className="w-full h-auto max-h-[480px] object-cover"
                    />
                  </div>
                  {sec.image.caption && (
                    <figcaption className="px-4 sm:px-5 py-3 text-xs font-mono text-[#A8B0BC] border-t border-white/[0.08]">
                      {renderRichInlineText(sec.image.caption)}
                    </figcaption>
                  )}
                </figure>
              )}

              {sec.comparisonImages && (
                <figure className="p-4 sm:p-5 rounded-2xl bg-[#14161A] border border-white/[0.1] flex flex-col gap-4 shadow-xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-[#0B0D10] border border-white/[0.08] overflow-hidden flex flex-col">
                      <div className="px-3 py-2 border-b border-white/[0.08] flex items-center justify-between gap-2 text-[11px] font-mono">
                        <span className="text-white/70 uppercase tracking-wider font-semibold">
                          {sec.comparisonImages.before.label}
                        </span>
                        {sec.comparisonImages.before.metrics && (
                          <span className="text-white/55">{sec.comparisonImages.before.metrics}</span>
                        )}
                      </div>
                      <img
                        src={sec.comparisonImages.before.src}
                        alt={sec.comparisonImages.before.alt}
                        loading="lazy"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                    <div className="rounded-xl bg-[#0B0D10] border border-[#D4F542]/40 overflow-hidden flex flex-col">
                      <div className="px-3 py-2 border-b border-[#D4F542]/20 flex items-center justify-between gap-2 text-[11px] font-mono">
                        <span className="text-[#D4F542] uppercase tracking-wider font-semibold">
                          {sec.comparisonImages.after.label}
                        </span>
                        {sec.comparisonImages.after.metrics && (
                          <span className="text-[#D4F542]/90">{sec.comparisonImages.after.metrics}</span>
                        )}
                      </div>
                      <img
                        src={sec.comparisonImages.after.src}
                        alt={sec.comparisonImages.after.alt}
                        loading="lazy"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </div>
                  {sec.comparisonImages.caption && (
                    <figcaption className="text-xs font-mono text-[#A8B0BC] border-t border-white/[0.06] pt-2.5">
                      {renderRichInlineText(sec.comparisonImages.caption)}
                    </figcaption>
                  )}
                </figure>
              )}

              {sec.callout && (
                <div
                  className={`p-5 sm:p-6 rounded-2xl border flex items-start gap-3 ${
                    sec.callout.tone === "warning"
                      ? "bg-amber-400/10 border-amber-400/35"
                      : sec.callout.tone === "info"
                      ? "bg-[#38BDF8]/10 border-[#38BDF8]/35"
                      : "bg-[#D4F542]/10 border-[#D4F542]/35"
                  }`}
                >
                  {sec.callout.tone === "warning" ? (
                    <AlertTriangle
                      className="w-5 h-5 text-amber-300 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Info
                      className={`w-5 h-5 shrink-0 mt-0.5 ${
                        sec.callout.tone === "info" ? "text-[#7DD3FC]" : "text-[#D4F542]"
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex flex-col gap-1 text-sm sm:text-base min-w-0">
                    <strong className="font-tight font-semibold text-[#F8F8F5]">
                      {sec.callout.title}
                    </strong>
                    <p className="text-white/85 leading-relaxed">{renderRichInlineText(sec.callout.body)}</p>
                  </div>
                </div>
              )}

              {sec.table && (
                <div className="rounded-2xl bg-[#14161A] border border-white/[0.1] overflow-hidden">
                  {sec.table.caption && (
                    <div className="px-4 sm:px-5 py-3 bg-[#0E1116] border-b border-white/[0.08] text-xs font-mono uppercase tracking-wider text-[#D4F542]">
                      {sec.table.caption}
                    </div>
                  )}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-white/[0.08] bg-[#0B0D10]/70">
                          {sec.table.headers.map((h) => (
                            <th
                              key={h}
                              className="px-4 py-3 font-mono text-[11px] uppercase tracking-wider text-[#A8B0BC] font-semibold"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="border-b last:border-b-0 border-white/[0.06] hover:bg-white/[0.02]"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 font-sans leading-relaxed ${
                                  cIdx === 0
                                    ? "font-medium text-[#F8F8F5]"
                                    : "text-[#A8B0BC]"
                                }`}
                              >
                                {renderRichInlineText(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {sec.chartSvg && (
                <figure className="p-5 sm:p-6 rounded-2xl bg-[#14161A] border border-white/[0.1] flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-wider text-[#D4F542]">
                    <span>{sec.chartSvg.title}</span>
                  </div>
                  <div
                    className="w-full overflow-x-auto text-[#F8F8F5]"
                    dangerouslySetInnerHTML={{ __html: sec.chartSvg.svgMarkup }}
                  />
                  <figcaption className="text-xs font-mono text-[#A8B0BC] border-t border-white/[0.06] pt-2.5">
                    {renderRichInlineText(sec.chartSvg.caption)} · Source: {sec.chartSvg.source}
                  </figcaption>
                </figure>
              )}
            </section>
          ))}

        {/* Article-Specific FAQs */}
        {post.faqs && post.faqs.length > 0 && (
          <section className="pt-6 border-t border-white/[0.08] flex flex-col gap-4">
            <h2 className="text-2xl sm:text-3xl font-tight font-semibold text-[#F8F8F5]">
              Frequently Asked Questions
            </h2>
            <div className="flex flex-col gap-3">
              {post.faqs.map((faq, idx) => (
                <details
                  key={idx}
                  open={idx === 0}
                  className="group rounded-2xl bg-[#14161A] border border-white/[0.1] p-5"
                >
                  <summary className="cursor-pointer font-tight font-semibold text-base sm:text-lg text-[#F8F8F5] group-open:text-[#D4F542] transition-colors list-none flex items-center justify-between gap-4">
                    <span>{faq.question}</span>
                    <span className="text-xs font-mono text-[#D4F542] shrink-0">+</span>
                  </summary>
                  <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed font-sans">
                    {renderRichInlineText(faq.answer)}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Verified Sources & Citations */}
        {post.sources && post.sources.length > 0 && (
          <section className="p-5 sm:p-6 rounded-2xl bg-[#0E1116] border border-white/[0.08] flex flex-col gap-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold">
              Sources &amp; Primary Documentation Referenced
            </h2>
            <ul className="flex flex-col gap-2 text-xs font-mono text-[#A8B0BC]">
              {post.sources.map((src, idx) => (
                <li key={idx} className="flex flex-wrap items-baseline gap-2">
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F8F8F5] hover:text-[#D4F542] inline-flex items-center gap-1 underline decoration-white/20"
                  >
                    <span>
                      {src.publisher}: {src.title}
                    </span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                  <span className="text-white/45">
                    ({src.publishedDate ? `${src.publishedDate} · ` : ""}Retrieved {src.retrievedDate})
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Contextual Service Callout Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#14161A] border border-[#D4F542]/40 flex flex-col gap-3 shadow-lg mt-2">
          <div className="flex items-center gap-2 text-[11px] font-mono text-[#D4F542] uppercase tracking-widest font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4F542]" />
            <span>{serviceMatch.badge}</span>
          </div>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
            {serviceMatch.summary}
          </p>
          <div className="pt-1">
            <Link
              href={serviceMatch.href}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-semibold text-[#D4F542] hover:text-white transition-colors"
            >
              <span>{serviceMatch.label}</span>
            </Link>
          </div>
        </div>

        {/* Consultation Callout */}
        <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-mono text-[#D4F542] uppercase tracking-wider">
              Want to apply this to your business?
            </span>
            <span className="text-sm text-white/80 font-medium">
              We tailor monthly Search Growth Partnerships and project builds around your website and priorities.
            </span>
          </div>
          <Button href="/book" variant="quiet" className="shrink-0 whitespace-nowrap">
            Discuss Your Growth Goals
          </Button>
        </div>
      </article>

      {/* Two Related Guides */}
      {relatedArticles.length > 0 && (
        <section className="py-20 px-6 md:px-8 lg:px-14 border-t border-white/[0.08] max-w-[1280px] mx-auto w-full">
          <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl sm:text-3xl font-tight font-semibold text-white">
                Related insights &amp; guides
              </h3>
              <Link
                href="/blogs"
                className="text-xs font-mono text-[#D4F542] hover:underline uppercase tracking-wider"
              >
                Read all Insights →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blogs/${rel.slug}`}
                  className="p-8 rounded-2xl bg-[#14161A]/80 border border-white/[0.08] hover:border-[#D4F542]/50 hover:bg-[#14161A] transition-all flex flex-col justify-between gap-6 group"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[#A8B0BC]">
                    <span className="text-[#D4F542] font-semibold">{rel.category}</span>
                    <span>{rel.readTime}</span>
                  </div>
                  <h4 className="text-2xl font-tight font-semibold text-white group-hover:text-[#D4F542] transition-colors leading-snug">
                    {rel.title}
                  </h4>
                  <p className="text-xs text-white/60 line-clamp-2 leading-relaxed">
                    {rel.excerpt}
                  </p>
                  <div className="text-xs font-mono text-[#D4F542] group-hover:translate-x-1.5 transition-transform flex items-center gap-1 font-semibold pt-2 border-t border-white/[0.06]">
                    Read guide →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
