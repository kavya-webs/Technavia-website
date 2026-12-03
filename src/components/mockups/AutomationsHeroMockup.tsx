"use client";

import React from "react";
import { motion } from "framer-motion";
import { Play, CheckCircle2, Clock, Zap, ArrowRight, Activity } from "lucide-react";

export function AutomationsHeroMockup() {
  const steps = [
    {
      time: "STAGE 01",
      title: "Enquiry Captured & Logged",
      desc: "Captures website, campaign, or WhatsApp enquiries cleanly into a structured intake queue",
      tag: "INTAKE",
    },
    {
      time: "STAGE 02",
      title: "Context Structured & Routed",
      desc: "Organizes the submitted requirements and routes high-priority requests to the right owner",
      tag: "ROUTING",
    },
    {
      time: "STAGE 03",
      title: "Prompt Acknowledgement Sent",
      desc: "Sends a clear confirmation and next-step link so prospects aren't left waiting",
      tag: "REPLY",
    },
    {
      time: "STAGE 04",
      title: "CRM Updated & Team Alerted",
      desc: "Logs contact history into your CRM or spreadsheet and notifies your team with a clear summary",
      tag: "SYNC",
    },
  ];

  return (
    <div className="w-full max-w-lg mx-auto rounded-2xl sm:rounded-3xl bg-[#14161A]/95 border border-white/[0.14] p-5 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.85)] flex flex-col gap-4 backdrop-blur-xl relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#D4F542]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#D4F542] animate-pulse" />
          <span className="text-[11px] font-mono text-white/50">EXAMPLE WORKFLOW ARCHITECTURE</span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#D4F542]/10 text-[#D4F542] border border-[#D4F542]/30 font-semibold uppercase">
          CUSTOM SCOPED
        </span>
      </div>

      {/* Pipeline Steps */}
      <div className="flex flex-col gap-2.5">
        {steps.map((st, idx) => (
          <motion.div
            key={st.time}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.12 }}
            className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-[#D4F542]/40 transition-all flex items-start gap-3 relative group"
          >
            {/* Active pulse dot */}
            <div className="relative mt-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4F542] block shadow-[0_0_8px_#D4F542]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4F542] absolute inset-0 animate-ping opacity-75" />
            </div>

            <div className="flex-1 flex flex-col gap-0.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-tight font-semibold text-[#F8F8F5]">
                  {st.title}
                </span>
                <span className="text-[10px] font-mono font-bold text-[#D4F542] bg-[#D4F542]/10 px-1.5 py-0.5 rounded">
                  {st.time}
                </span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                {st.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom strip */}
      <div className="p-3 rounded-xl bg-[#D4F542]/[0.05] border border-[#D4F542]/30 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-2 text-white">
          <Zap className="w-4 h-4 text-[#D4F542]" />
          <span>Built Around Your Existing Tools</span>
        </div>
        <span className="text-[#D4F542] font-semibold">Logging &amp; Error Alerts Included</span>
      </div>
    </div>
  );
}

export default AutomationsHeroMockup;
