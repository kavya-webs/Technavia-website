import React, { Suspense } from "react";
import { Metadata } from "next";
import { ArrowRight, CheckCircle2, XCircle, ShieldCheck } from "lucide-react";
import { ServiceJsonLd, FaqJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { AutomationsHeroMockup } from "@/components/mockups/AutomationsHeroMockup";
import { TopAuditMicroForm } from "@/components/forms/TopAuditMicroForm";
import { ServiceBookingForm } from "@/components/forms/ServiceBookingForm";
import { ServiceRelatedStrip } from "@/components/sections/ServiceRelatedStrip";
import { AdHeaderBar } from "@/components/ui/AdHeaderBar";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "AI & Workflow Automation — Practical Lead Routing & CRM Systems",
  description:
    "Separately scoped workflow automation by Technavia Technology connecting website enquiries, WhatsApp or email alerts, CRM records, and follow-up—with optional ongoing support.",
  alternates: {
    canonical: "https://technaviatechnology.com/services/ai-automations",
  },
  openGraph: {
    title: "AI & Workflow Automation | Technavia Technology",
    description:
      "Project-scoped AI and workflow automation connecting inbound enquiries, team alerts, CRM updates, and operational handoffs cleanly.",
    url: "https://technaviatechnology.com/services/ai-automations",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — AI & Workflow Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI & Workflow Automation | Technavia Technology",
    description:
      "Practical project-scoped automation connecting inbound enquiries, notifications, and CRMs cleanly—with optional support.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

const PAIN_COMPARISON = [
  {
    manual: "Enquiries sit unread across shared inboxes while buyers move on elsewhere",
    automated: "Structured capture routes new enquiries promptly with clear alerts",
  },
  {
    manual: "Team members spend hours copying form notes into CRMs and spreadsheets",
    automated: "Contact details, source notes, and status updates sync automatically",
  },
  {
    manual: "Inconsistent follow-up depends entirely on who checks email first",
    automated: "Clear acknowledgement messages and owner assignment keep handoffs consistent",
  },
  {
    manual: "Fragile patchwork scripts fail silently without telling anyone",
    automated: "Built with validation, clear logging, and error alerts if a service changes",
  },
  {
    manual: "Mandatory complex software retainers even for straightforward workflows",
    automated: "Scoped cleanly as a dedicated project with optional ongoing maintenance",
  },
];

const TARGET_AUDIENCE = [
  {
    tag: "GROWING SERVICE TEAMS",
    title: "Businesses Handling Steady Enquiries",
    desc: "Reducing response lag when new leads arrive from Google search, website forms, or WhatsApp after hours or between meetings.",
  },
  {
    tag: "LEAN OPERATIONS",
    title: "Teams Tired of Manual CRM Updates",
    desc: "Connecting website intake directly to your tracking sheet or CRM so staff focus on real client conversations.",
  },
  {
    tag: "SUPPORTING SEARCH GROWTH",
    title: "Companies Converting More Search Traffic",
    desc: "Ensuring higher organic enquiry volume turns into organized, timely follow-up rather than inbox clutter.",
  },
];

const BLUEPRINT_STAGES = [
  {
    num: "01",
    tag: "STAGE 01 · CAPTURE",
    title: "Structured Intake",
    desc: "Prospect submits your website or enquiry form; key contact details and goals are validated cleanly.",
  },
  {
    num: "02",
    tag: "STAGE 02 · CONTEXT",
    title: "Categorization & Routing",
    desc: "Deterministic rules and optional AI classification sort enquiries by service line or priority.",
  },
  {
    num: "03",
    tag: "STAGE 03 · REPLY",
    title: "Enquiry Acknowledgement & Next Step",
    desc: "New enquiries receive a timely, polite confirmation or routing update so potential clients know their request is being handled.",
  },
  {
    num: "04",
    tag: "CLEAN RECORDS",
    title: "CRM Sync & Team Alerts",
    desc: "Your CRM or internal tracking sheet updates cleanly, and your team receives an organized notification with key enquiry context.",
  },
];

const WORKFLOW_CARDS = [
  {
    num: "01",
    title: "Enquiry Routing & Notifications",
    desc: "Capture leads from your website or campaigns, organize required context, and alert the right team member promptly.",
  },
  {
    num: "02",
    title: "Structured Intake & Triage",
    desc: "Sort inbound enquiries by service line, region, or priority using deterministic rules and practical AI categorization.",
  },
  {
    num: "03",
    title: "CRM & Spreadsheet Sync",
    desc: "Keep enquiry records, status changes, and contact details aligned across your forms and customer tracking tools.",
  },
  {
    num: "04",
    title: "Follow-Up Coordination",
    desc: "Reduce dropped threads with structured follow-up reminders, confirmation messages, and scheduling handoffs.",
  },
  {
    num: "05",
    title: "Client Onboarding Workflows",
    desc: "Automate repetitive admin kickoff tasks—folder setup, intake checklists, and internal task creation once projects begin.",
  },
  {
    num: "06",
    title: "Activity Digests & Monitoring",
    desc: "Receive regular enquiry summaries and error alerts so your team spots bottlenecks without digging through spreadsheets.",
  },
];

const FAQS = [
  {
    question: "How does AI & Workflow Automation work with Search Growth?",
    answer:
      "Search Growth helps bring qualified prospects to your website, and workflow automation helps ensure those enquiries are routed, logged, and acknowledged without manual copy-pasting. Automation builds are scoped separately as focused projects.",
  },
  {
    question: "Do we have to replace our existing CRM or email setup?",
    answer:
      "No. We inspect the tools and inbox setup your team already uses first, and connect workflows to fit your real operational process—whether that involves a full CRM or structured sheets and notifications.",
  },
  {
    question: "What happens if an API or third-party integration throws an error?",
    answer:
      "Any automation depends on third-party platforms and APIs, which can occasionally change or rate-limit. We design clear validation, logging, and error notifications so issues surface right away instead of dropping enquiries silently.",
  },
  {
    question: "Is ongoing maintenance required or optional?",
    answer:
      "It is optional. Every project includes clear handover documentation and testing, and businesses that want ongoing workflow updates, API monitoring, or expansion can add optional support.",
  },
  {
    question: "Can small teams start with just one practical workflow?",
    answer:
      "Yes. Most clients start with one high-value bottleneck—such as clean website-to-CRM lead capture and instant team alerts—before expanding into broader workflow automation.",
  },
];

export default function AiAutomationsPage() {
  return (
    <div className="relative min-h-screen bg-[#0B0D10] text-[#F8F8F5] selection:bg-[#D4F542] selection:text-black">
      {/* Sticky Top Notification Strip */}
      <Suspense fallback={null}>
        <AdHeaderBar offerText="Project-Scoped Service: Practical lead handling & workflow automation connecting your site and CRM." />
      </Suspense>

      {/* SEO Structured Data */}
      <ServiceJsonLd
        name="AI & Workflow Automation"
        description="Project-scoped workflow automation connecting inbound website enquiries, notifications, CRM updates, and routine operational handoffs—with optional ongoing support."
        serviceType="AI & Business Workflow Automation"
        url="https://technaviatechnology.com/services/ai-automations"
      />
      <FaqJsonLd faqs={FAQS} pageUrl="https://technaviatechnology.com/services/ai-automations" />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Services", item: "/services" },
          { name: "AI & Workflow Automation", item: "/services/ai-automations" },
        ]}
      />

      {/* ========================================================
          SECTION 1: HERO
          ======================================================== */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#D4F542]/[0.03] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline & CTA */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] w-fit">
              <span className="w-2 h-2 rounded-full bg-[#D4F542] shadow-[0_0_8px_#D4F542]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-white/85">
                PROJECT-SCOPED CAPABILITY · PRACTICAL LEAD &amp; CRM AUTOMATION
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-tight font-semibold tracking-[-0.04em] text-white leading-[1.06]">
              Handle inbound enquiries faster with{" "}
              <span className="text-[#D4F542]">practical workflow automation</span>.
            </h1>

            <p className="text-sm sm:text-base text-white/75 leading-relaxed font-sans max-w-2xl">
              As stronger search visibility brings more leads into your business, slow manual handoffs cost real opportunities. We build project-scoped workflows connecting your website enquiries, team notifications, CRM updates, and follow-up processes—with optional ongoing support.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#service-book"
                className="h-12 sm:h-14 px-8 rounded-xl bg-[#D4F542] hover:bg-[#D4F542]/90 text-black font-mono font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-[0_0_24px_rgba(212,245,66,0.35)] cursor-pointer"
              >
                <span>Discuss Your Growth Goals</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#automation-flow"
                className="h-12 sm:h-14 px-6 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-white font-mono text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>See How Workflows Run ↓</span>
              </a>
            </div>

            {/* Micro-Trust Strip */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 pt-3 text-[11px] font-mono text-white/50">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D4F542]" />
                <span>PROMPT ENQUIRY ROUTING</span>
              </div>
              <span className="text-white/20">·</span>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D4F542]" />
                <span>CRM &amp; NOTIFICATION SYNC</span>
              </div>
              <span className="text-white/20">·</span>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D4F542]" />
                <span>LOGGING &amp; ERROR ALERTS</span>
              </div>
            </div>
          </div>

          {/* Right Column: Top Enquiry Micro-Form */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none">
            <TopAuditMicroForm
              headline="Discuss Your Lead & Workflow Systems"
              subhead="Tell us where manual enquiry handling or CRM entry slows your team down. We'll help scope a clean workflow."
              serviceName="AI & Workflow Automation"
              sourcePage="/services/ai-automations"
              submitLabel="Discuss Your Growth Goals →"
            />
          </div>
        </div>
      </section>

      {/* Workflow Architecture Visualization Showcase */}
      <section className="py-12 md:py-16 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0B0D10]">
        <div className="max-w-[900px] mx-auto">
          <AutomationsHeroMockup />
        </div>
      </section>

      {/* ========================================================
          SECTION 2: BEFORE VS AFTER COMPARISON
          ======================================================== */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0E1014]">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-3 text-center max-w-3xl mx-auto">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542]">
              THE COST OF DISCONNECTED FOLLOW-UP
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-white">
              Slow or inconsistent follow-up leaks hard-won search opportunities.
            </h2>
            <p className="text-xs sm:text-sm text-white/60">
              Connecting enquiries, notifications, and CRM tracking removes repetitive bottlenecks without forcing your team to adopt complicated tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Left: Pain Column */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#14161A]/80 border border-red-500/20 flex flex-col gap-5">
              <div className="flex items-center gap-2 pb-3 border-b border-white/[0.06]">
                <XCircle className="w-4 h-4 text-red-400" />
                <span className="text-xs font-mono uppercase tracking-wider text-red-400 font-semibold">
                  MANUAL B2B OPERATIONS
                </span>
              </div>
              <div className="flex flex-col gap-4">
                {PAIN_COMPARISON.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <XCircle className="w-4 h-4 text-red-400/70 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-white/70 font-sans leading-relaxed">
                      {item.manual}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Outcome Column */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#14161A] border border-[#D4F542]/40 shadow-[0_0_30px_rgba(212,245,66,0.08)] flex flex-col gap-5">
              <div className="flex items-center gap-2 pb-3 border-b border-white/[0.06]">
                <CheckCircle2 className="w-4 h-4 text-[#D4F542]" />
                <span className="text-xs font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                  AUTOMATED WITH TECHNAVIA TECHNOLOGY
                </span>
              </div>
              <div className="flex flex-col gap-4">
                {PAIN_COMPARISON.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-white/90 font-sans leading-relaxed">
                      {item.automated}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 3: TARGET AUDIENCE
          ======================================================== */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08]">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-3 text-center max-w-2xl mx-auto">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542]">
              FIT ASSESSMENT
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-white">
              Built for B2B sales &amp; operations teams.
            </h2>
            <p className="text-xs sm:text-sm text-white/60">
              Designed specifically for companies with steady inbound lead flow who want higher conversion without hiring more coordinators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TARGET_AUDIENCE.map((aud, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl bg-[#14161A] border border-white/[0.08] hover:border-white/[0.2] transition-colors flex flex-col gap-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                  <span className="text-[10px] font-mono text-[#D4F542] font-semibold uppercase tracking-wider">
                    {aud.tag}
                  </span>
                  <span className="text-xs font-mono text-white/30">0{idx + 1}</span>
                </div>
                <h3 className="text-lg font-tight font-semibold text-white">{aud.title}</h3>
                <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-sans">{aud.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 4: LIVE PIPELINE BLUEPRINT
          ======================================================== */}
      <section id="automation-flow" className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0E1014]">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-3 text-center max-w-2xl mx-auto">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542]">
              HOW IT WORKS
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-white">
              How a structured enquiry workflow runs.
            </h2>
            <p className="text-xs sm:text-sm text-white/60">
              Four coordinated stages connecting enquiry intake, routing, confirmation, and CRM records cleanly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BLUEPRINT_STAGES.map((stg) => (
              <div
                key={stg.num}
                className="p-6 rounded-2xl bg-[#14161A] border border-white/[0.08] flex flex-col gap-4 relative"
              >
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                  <span className="text-2xl font-tight font-bold text-[#D4F542] font-mono">
                    {stg.num}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#D4F542]/10 text-[#D4F542] border border-[#D4F542]/20">
                    {stg.tag}
                  </span>
                </div>
                <h3 className="text-base font-tight font-semibold text-white">{stg.title}</h3>
                <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-sans">{stg.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 5: WHAT WE AUTOMATE (6 WORKFLOW CARDS)
          ======================================================== */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08]">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-3 text-center max-w-3xl mx-auto">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542]">
              WORKFLOW EXAMPLES
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-white">
              Six practical workflows we scope and connect.
            </h2>
            <p className="text-xs sm:text-sm text-white/60">
              Tailored project workflows integrated with your existing tools and documented cleanly for your team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORKFLOW_CARDS.map((wf) => (
              <div
                key={wf.num}
                className="p-6 sm:p-7 rounded-2xl bg-[#14161A] border border-white/[0.08] hover:border-[#D4F542]/30 transition-colors flex flex-col gap-3"
              >
                <div className="text-xs font-mono text-[#D4F542] font-semibold">{wf.num}</div>
                <h3 className="text-base font-tight font-semibold text-white">{wf.title}</h3>
                <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-sans">{wf.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 6: WORKFLOW RELIABILITY & DOCUMENTATION BANNER
          ======================================================== */}
      <section className="py-16 md:py-20 px-6 md:px-10 lg:px-16 border-b border-white/[0.08]">
        <div className="max-w-[1100px] mx-auto p-8 sm:p-12 rounded-3xl bg-[#14161A] border-2 border-[#D4F542] shadow-[0_0_40px_rgba(212,245,66,0.18)] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="flex items-center gap-2 text-[#D4F542] font-mono text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-5 h-5 text-[#D4F542]" />
              <span>PRACTICAL DELIVERY &amp; OPTIONAL SUPPORT</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-tight font-semibold text-white">
              Transparent Scoping, Logging &amp; Clear Handover
            </h3>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              Every automation project is tested with live inputs, documented for your team, and configured with error notifications so API or workflow issues are caught promptly. Optional ongoing maintenance is available whenever your stack evolves.
            </p>
          </div>

          <div className="shrink-0 w-full md:w-auto">
            <a
              href="#service-book"
              className="h-12 sm:h-14 px-8 rounded-xl bg-[#D4F542] hover:bg-[#D4F542]/90 text-black font-mono font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-[0_0_20px_rgba(212,245,66,0.3)] cursor-pointer"
            >
              <span>Discuss Your Growth Goals</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 7: FAQS
          ======================================================== */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0E1014]">
        <div className="max-w-[900px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2 text-center">
            <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#D4F542]">
              CLARITY FIRST
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-white">
              Common questions about workflow automation.
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#14161A] border border-white/[0.08] flex flex-col gap-2.5"
              >
                <h3 className="text-base font-tight font-semibold text-white flex items-center justify-between">
                  <span>{faq.question}</span>
                  <span className="text-[#D4F542] font-mono text-xs">0{idx + 1}</span>
                </h3>
                <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-sans">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 8: DEDICATED SERVICE BOOKING FORM
          ======================================================== */}
      <section id="service-book" className="py-16 md:py-20 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] scroll-mt-24">
        <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-8">
          <ServiceBookingForm serviceType="ai-automations" />

          <div className="max-w-2xl mx-auto w-full rounded-2xl bg-[#14161A]/80 border border-[#D4F542]/30 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F8F8F5]">
              <Sparkles className="w-4 h-4 text-[#D4F542] shrink-0" aria-hidden="true" />
              <span>Want to combine SEO, website optimization, and AI automation into one custom plan?</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs shrink-0">
              <Link href="/pricing#custom-growth-systems" className="text-[#D4F542] hover:underline font-semibold">
                Explore Pricing →
              </Link>
              <Link href="/services/seo" className="text-white/80 hover:text-[#D4F542]">
                Search Growth →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Guides & Process Strip (hidden when ?ad=1 or utm_source is active) */}
      <ServiceRelatedStrip serviceType="ai-automations" />
    </div>
  );
}
