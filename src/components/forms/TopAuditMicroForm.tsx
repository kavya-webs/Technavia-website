"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, Sparkles } from "lucide-react";
import { trackGenerateLead } from "@/lib/analytics";

export interface TopAuditMicroFormProps {
  headline?: string;
  subhead?: string;
  serviceName?: string;
  sourcePage?: string;
  submitLabel?: string;
  className?: string;
}

/**
 * Compact, high-converting 3-field dark-HUD hero micro-form.
 * Accepts either Email or WhatsApp/Phone, with Website URL strictly optional.
 */
export function TopAuditMicroForm({
  headline = "Discuss Your Search & Website Goals",
  subhead = "Share your details and optional website URL. We'll review your current search visibility and website experience directly.",
  serviceName = "Search Growth Partnership (SEO, AEO & GEO)",
  sourcePage = "/",
  submitLabel = "Discuss Your Growth Goals →",
  className = "",
}: TopAuditMicroFormProps) {
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [websiteHp, setWebsiteHp] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMessage("Please enter your name.");
      return;
    }

    const cleanContact = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const digits = cleanContact.replace(/\D/g, "");
    const isPhone = !isEmail && digits.length >= 7 && digits.length <= 16 && /^[+\d\s\-().]+$/.test(cleanContact);

    if (!cleanContact || (!isEmail && !isPhone)) {
      setErrorMessage("Enter a valid WhatsApp / phone number or email.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          contact: cleanContact,
          websiteUrl: websiteUrl.trim(),
          services: [serviceName],
          projectBrief: `Growth Goals Brief (${serviceName})`,
          sourcePage,
          website_hp: websiteHp,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not submit your enquiry.");
      }

      setIsSuccess(true);
      trackGenerateLead({
        formName: "TopAuditMicroForm",
        service: serviceName,
        sourcePage,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setFullName("");
    setContact("");
    setWebsiteUrl("");
    setErrorMessage(null);
  };

  return (
    <div
      className={`w-full rounded-2xl bg-[#14161A]/95 border border-[#D4F542]/35 p-5 sm:p-6 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.85)] relative overflow-hidden ${className}`}
    >
      {/* Top neon lime highlight bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4F542] to-transparent" />

      {isSuccess ? (
        <div className="py-6 text-center flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#D4F542]/15 border border-[#D4F542]/40 flex items-center justify-center text-[#D4F542]">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="text-lg sm:text-xl font-tight font-semibold text-[#F8F8F5]">
            Enquiry Received
          </h3>
          <p className="text-xs text-[#A8B0BC] leading-relaxed max-w-xs">
            Thanks, <span className="text-[#F8F8F5] font-medium">{fullName}</span>. Our team will review your business context and reply directly.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-mono text-[#D4F542] hover:underline cursor-pointer pt-1"
          >
            ← Submit another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} data-clarity-mask="true" className="flex flex-col gap-3.5">
          {/* Honeypot */}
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

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#D4F542] shrink-0" />
              <span className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#D4F542] font-semibold">
                START A CONVERSATION · DIRECT RESPONSE
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-tight font-semibold text-[#F8F8F5] leading-snug">
              {headline}
            </h2>
            <p className="text-xs text-[#A8B0BC] leading-relaxed font-sans">
              {subhead}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 pt-1">
            <div>
              <label className="sr-only" htmlFor="micro-name">
                Your Name
              </label>
              <input
                id="micro-name"
                type="text"
                required
                placeholder="Your Name *"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10]/90 border border-white/[0.12] focus:border-[#D4F542] text-[#F8F8F5] text-xs font-mono outline-none transition-colors placeholder:text-[#A8B0BC]/70"
              />
            </div>

            <div>
              <label className="sr-only" htmlFor="micro-contact">
                WhatsApp / Phone or Email
              </label>
              <input
                id="micro-contact"
                type="text"
                required
                placeholder="WhatsApp / Phone or Email *"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10]/90 border border-white/[0.12] focus:border-[#D4F542] text-[#F8F8F5] text-xs font-mono outline-none transition-colors placeholder:text-[#A8B0BC]/70"
              />
            </div>

            <div>
              <label className="sr-only" htmlFor="micro-website">
                Website URL (Optional)
              </label>
              <input
                id="micro-website"
                type="text"
                placeholder="Website URL (Optional)"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10]/90 border border-white/[0.12] focus:border-[#D4F542] text-[#F8F8F5] text-xs font-mono outline-none transition-colors placeholder:text-[#A8B0BC]/70"
              />
            </div>
          </div>

          {errorMessage && (
            <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-2 text-red-400 text-[11px] font-mono">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 rounded-xl bg-[#D4F542] hover:bg-[#e1fa6c] disabled:opacity-60 text-[#0B0D10] font-tight font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_24px_rgba(212,245,66,0.3)] mt-0.5"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting Enquiry...</span>
              </>
            ) : (
              <>
                <span>{submitLabel.replace(/\s*→$/, "")}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <p className="text-[11px] font-mono text-[#A8B0BC] text-center tracking-tight">
            Plain-English advice &middot; Custom scoped &middot; Zero obligation
          </p>
        </form>
      )}
    </div>
  );
}

export default TopAuditMicroForm;
