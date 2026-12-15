"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { trackGenerateLead } from "@/lib/analytics";

export type ServicePageType = "seo" | "web-development" | "ai-automations";

interface ServiceBookingFormProps {
  serviceType: ServicePageType;
  preselectedOption?: string;
}

const SERVICE_CONFIGS = {
  seo: {
    serviceName: "Search Growth Partnership (SEO, AEO & GEO)",
    headline: "Discuss Your Search Growth Priorities",
    subhead:
      "Share your business context and search priorities below. We review your website, competition, and market before recommending a monthly partnership scope.",
    group1Label: "Current Website Situation:",
    group1Options: ["Established Business Website", "E-Commerce Store", "Multi-Location or Regional", "Launching or Rebuilding Soon"],
    group2Label: "What matters most right now?",
    group2Options: [
      "Increase Qualified Google Search Traffic",
      "Strengthen AEO & AI Search Clarity",
      "Fix Technical SEO & Site Structure",
      "Build Authority & Useful Content",
    ],
    nameLabel: "Your Name",
    emailLabel: "WhatsApp / Phone or Email",
    websiteLabel: "Website URL (Optional)",
    websitePlaceholder: "https://yourcompany.com (optional)",
    competitorLabel: "Top Competitor Name or URL (Optional)",
    competitorPlaceholder: "e.g. competitor.com",
    hasCompetitorField: true,
    submitLabel: "Discuss Your Growth Goals →",
    trustLine: "Custom monthly scope · Plain-English plan · Zero obligation",
  },
  "web-development": {
    serviceName: "Website Development & Optimization",
    headline: "Discuss Your Website Goals",
    subhead:
      "Tell us what your website needs to do better today—whether clarifying your offer, improving mobile usability, or building a search-friendly foundation.",
    group1Label: "What best describes your site today?",
    group1Options: ["E-Commerce Store", "Business / Service Website", "WordPress or Template Site", "Planning a New Website"],
    group2Label: "Main priority right now:",
    group2Options: ["Turn More Visits Into Enquiries", "Improve Speed & Mobile Usability", "Clearer Messaging & Redesign", "Support Future SEO Growth"],
    nameLabel: "Your Name",
    emailLabel: "WhatsApp / Phone or Email",
    websiteLabel: "Website URL (Optional)",
    websitePlaceholder: "https://yourcompany.com (optional)",
    competitorLabel: "",
    competitorPlaceholder: "",
    hasCompetitorField: false,
    submitLabel: "Discuss Your Growth Goals →",
    trustLine: "Separately scoped project · Plain-English scope · Full asset ownership",
  },
  "ai-automations": {
    serviceName: "AI & Workflow Automation",
    headline: "Discuss Your Lead & Workflow Systems",
    subhead:
      "Show us where manual enquiry handling, follow-up coordination, or CRM updates are slowing your team down so we can scope a practical workflow.",
    group1Label: "First Workflow to Streamline:",
    group1Options: ["Instant Enquiry Notifications & Routing", "CRM Sync & Lead Updates", "Structured Intake & Triage", "Internal Reporting & Handoffs"],
    group2Label: "Tools Currently in Use:",
    group2Options: ["Email / WhatsApp + Spreadsheets", "CRM Software", "Website Forms / Ad Leads", "Mixed or Not Set Up Yet"],
    nameLabel: "Full Name",
    emailLabel: "WhatsApp / Phone or Email",
    websiteLabel: "Website URL (Optional)",
    websitePlaceholder: "https://company.com (optional)",
    competitorLabel: "",
    competitorPlaceholder: "",
    hasCompetitorField: false,
    submitLabel: "Discuss Your Growth Goals →",
    trustLine: "Practical project scope · Clear logging · Optional ongoing support",
  },
} as const;

export function ServiceBookingForm({ serviceType, preselectedOption }: ServiceBookingFormProps) {
  const config = SERVICE_CONFIGS[serviceType];

  const [step, setStep] = useState<1 | 2>(1);

  // Diagnostic pills
  const [pill1, setPill1] = useState<string>(preselectedOption || config.group1Options[0]);
  const [pill2, setPill2] = useState<string>(config.group2Options[0]);

  useEffect(() => {
    if (preselectedOption) {
      setPill1(preselectedOption);
    }
  }, [preselectedOption]);

  // Contact capture inputs
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [competitorUrl, setCompetitorUrl] = useState("");

  // Honeypot
  const [websiteHp, setWebsiteHp] = useState("");

  // Submission Status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNext = () => {
    setErrorMessage(null);
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }

    const cleanContact = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const digits = cleanContact.replace(/\D/g, "");
    const isPhone = !isEmail && digits.length >= 7 && digits.length <= 16 && /^[+\d\s\-().]+$/.test(cleanContact);

    if (!cleanContact || (!isEmail && !isPhone)) {
      setErrorMessage("Please enter a valid work email or WhatsApp / phone number.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload: Record<string, unknown> = {
        fullName: fullName.trim(),
        contact: cleanContact,
        websiteUrl: websiteUrl.trim(),
        services: [`${config.serviceName} (${pill1})`],
        sourcePage: `/services/${serviceType}`,
        website_hp: websiteHp,
      };

      if (serviceType === "seo") {
        payload.aiGoal = pill1;
        payload.aiPresence = pill2;
        if (competitorUrl.trim()) payload.competitorUrl = competitorUrl.trim();
      } else if (serviceType === "web-development") {
        payload.platform = pill1;
        payload.biggestLeak = pill2;
      } else if (serviceType === "ai-automations") {
        payload.firstBottleneck = pill1;
        payload.crmStack = pill2;
      }

      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit request. Please try again.");
      }

      setIsSuccess(true);
      trackGenerateLead({
        formName: "ServiceBookingForm",
        service: `${config.serviceName} (${pill1})`,
        sourcePage: `/services/${serviceType}`,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An unexpected error occurred. Please try again.";
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setStep(1);
    setFullName("");
    setContact("");
    setWebsiteUrl("");
    setCompetitorUrl("");
    setErrorMessage(null);
  };

  return (
    <div
      className="w-full max-w-2xl mx-auto rounded-3xl bg-[#14161A]/95 border border-[#D4F542]/30 p-6 sm:p-10 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,0.9)] relative overflow-hidden"
    >
      {/* Decorative top neon lime highlight line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4F542] to-transparent" />

      {isSuccess ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="py-12 text-center flex flex-col items-center gap-4"
        >
          <div className="w-16 h-16 rounded-full bg-[#D4F542]/10 border border-[#D4F542]/40 flex items-center justify-center text-[#D4F542]">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-2xl sm:text-3xl font-tight font-semibold text-[#F8F8F5]">
              Growth Enquiry Received
            </h3>
            <p className="text-xs sm:text-sm text-white/70 max-w-md mx-auto leading-relaxed">
              Thank you, <span className="text-white font-medium">{fullName}</span>. Our team will review{" "}
              {websiteUrl ? (
                <span className="text-[#D4F542] font-mono">{websiteUrl}</span>
              ) : (
                "your business details"
              )}{" "}
              and follow up directly regarding <span className="text-white font-medium">{pill1}</span>.
            </p>
          </div>

          <div className="pt-4">
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-mono text-[#D4F542] hover:underline cursor-pointer"
            >
              ← Submit another enquiry
            </button>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} data-clarity-mask="true" className="flex flex-col gap-6">
          {/* Honeypot field for bot suppression */}
          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              name="website_hp"
              tabIndex={-1}
              autoComplete="off"
              value={websiteHp}
              onChange={(e) => setWebsiteHp(e.target.value)}
            />
          </div>

          {/* Form Header */}
          <div className="flex flex-col gap-2 pb-4 border-b border-white/[0.08]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D4F542] shadow-[0_0_8px_#D4F542]" />
                <span className="text-[11px] font-mono tracking-wider uppercase text-[#D4F542] font-semibold">
                  {step === 1 ? "Step 01 / 02 · Quick Match" : "Step 02 / 02 · Direct Delivery"}
                </span>
              </div>
              {step === 2 && (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-[11px] font-mono text-white/50 hover:text-[#D4F542] flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Adjust selection</span>
                </button>
              )}
            </div>

            <h3 className="text-xl sm:text-2xl font-tight font-semibold text-[#F8F8F5] leading-tight pt-1">
              {config.headline}
            </h3>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-sans">
              {config.subhead}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 ? (
              /* STEP 1: Micro-Commitment Diagnostic Pills */
              <motion.div
                key="step-1-diagnostics"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-5"
              >
                {/* Pill Group 1 */}
                <div className="flex flex-col gap-2.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-white/70 font-semibold">
                    {config.group1Label}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {config.group1Options.map((opt) => {
                      const isSelected = pill1 === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setPill1(opt)}
                          className={`px-3.5 py-2.5 rounded-xl text-left text-xs font-mono transition-all flex items-center justify-between border cursor-pointer ${
                            isSelected
                              ? "bg-[#D4F542] text-black font-semibold border-[#D4F542] shadow-[0_0_16px_rgba(212,245,66,0.25)]"
                              : "bg-white/[0.04] text-white/80 border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.2]"
                          }`}
                        >
                          <span>{opt}</span>
                          <span
                            className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ml-2 ${
                              isSelected ? "border-black bg-black text-[#D4F542]" : "border-white/30"
                            }`}
                          >
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#D4F542]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pill Group 2 */}
                <div className="flex flex-col gap-2.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-white/70 font-semibold">
                    {config.group2Label}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {config.group2Options.map((opt) => {
                      const isSelected = pill2 === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setPill2(opt)}
                          className={`px-3.5 py-2.5 rounded-xl text-left text-xs font-mono transition-all flex items-center justify-between border cursor-pointer ${
                            isSelected
                              ? "bg-[#D4F542] text-black font-semibold border-[#D4F542] shadow-[0_0_16px_rgba(212,245,66,0.25)]"
                              : "bg-white/[0.04] text-white/80 border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.2]"
                          }`}
                        >
                          <span>{opt}</span>
                          <span
                            className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ml-2 ${
                              isSelected ? "border-black bg-black text-[#D4F542]" : "border-white/30"
                            }`}
                          >
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#D4F542]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Next Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full h-12 rounded-xl bg-[#D4F542] hover:bg-[#D4F542]/90 text-black font-mono font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-transform active:scale-[0.99] cursor-pointer shadow-[0_0_24px_rgba(212,245,66,0.3)]"
                  >
                    <span>Next Step: Contact Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ) : (
              /* STEP 2: High-Speed Contact Capture */
              <motion.div
                key="step-2-capture"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-4"
              >
                {/* Selected Summary Pill */}
                <div className="px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-white/70 flex flex-wrap items-center gap-2">
                  <span className="text-[#D4F542]">✓ Selection:</span>
                  <span>{pill1}</span>
                  <span className="text-white/30">·</span>
                  <span>{pill2}</span>
                </div>

                {/* Name + Contact Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">
                      {config.nameLabel} <span className="text-[#D4F542]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Mercer"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/[0.12] focus:border-[#D4F542] focus:bg-white/[0.08] text-white text-xs font-mono outline-none transition-all placeholder:text-white/30"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">
                      {config.emailLabel} <span className="text-[#D4F542]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="alex@company.com or +91..."
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/[0.12] focus:border-[#D4F542] focus:bg-white/[0.08] text-white text-xs font-mono outline-none transition-all placeholder:text-white/30"
                    />
                  </div>
                </div>

                {/* Website URL (Optional) */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">
                    {config.websiteLabel}
                  </label>
                  <input
                    type="text"
                    placeholder={config.websitePlaceholder}
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/[0.12] focus:border-[#D4F542] focus:bg-white/[0.08] text-white text-xs font-mono outline-none transition-all placeholder:text-white/30"
                  />
                </div>

                {/* Optional Competitor URL for SEO / AI */}
                {config.hasCompetitorField && (
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">
                      {config.competitorLabel}
                    </label>
                    <input
                      type="text"
                      placeholder={config.competitorPlaceholder}
                      value={competitorUrl}
                      onChange={(e) => setCompetitorUrl(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/[0.12] focus:border-[#D4F542] focus:bg-white/[0.08] text-white text-xs font-mono outline-none transition-all placeholder:text-white/30"
                    />
                  </div>
                )}

                {/* Error Message */}
                {errorMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-2 text-red-400 text-xs font-mono"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}

                {/* Submit Action */}
                <div className="pt-2 flex flex-col gap-2.5">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 rounded-xl bg-[#D4F542] hover:bg-[#D4F542]/90 disabled:opacity-60 text-black font-mono font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-transform active:scale-[0.99] cursor-pointer shadow-[0_0_24px_rgba(212,245,66,0.3)]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Enquiry...</span>
                      </>
                    ) : (
                      <span>{config.submitLabel}</span>
                    )}
                  </button>

                  <div className="text-[11px] font-mono text-white/50 text-center tracking-tight">
                    {config.trustLine}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      )}
    </div>
  );
}

export default ServiceBookingForm;
