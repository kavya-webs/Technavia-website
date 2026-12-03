"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Maximize2, X, Camera } from "lucide-react";
import type { ProofScreenshotSlot } from "@/lib/data";

export function EvidenceScreenshotFrame({
  slot,
  domain,
}: {
  slot?: ProofScreenshotSlot;
  domain: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  if (!slot) return null;

  const cleanDomain = domain.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <>
      <figure className="rounded-3xl overflow-hidden bg-[#14161A] border border-white/[0.12] shadow-[0_20px_50px_rgba(0,0,0,0.65)] flex flex-col">
        {/* Obsidian Tool Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-[#0B0D10] border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2.5 py-0.5 rounded-full bg-[#D4F542] text-[#0B0D10] font-mono text-[10px] font-bold uppercase tracking-wider shrink-0">
              SLOT #{slot.slotId}
            </span>
            <span className="text-[11px] font-mono text-white/75 uppercase tracking-wider truncate">
              {slot.toolLabel}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[10px] font-mono text-white/60">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4F542]" />
              {cleanDomain}
            </span>
            {slot.src && (
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.07] hover:bg-[#D4F542] text-white hover:text-[#0B0D10] font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                aria-label={`Expand ${slot.title}`}
              >
                <Maximize2 className="w-3 h-3" aria-hidden="true" />
                <span>Zoom</span>
              </button>
            )}
          </div>
        </div>

        {/* Visual Area: Natural 3:1 edge-to-edge capture with Lightbox OR Clean Blank Proof Space */}
        {slot.src ? (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="relative aspect-[3/1] w-full bg-[#0B0D10] overflow-hidden group cursor-zoom-in block text-left"
            aria-label={`Open full size screenshot: ${slot.title}`}
          >
            <Image
              src={slot.src}
              alt={slot.title}
              fill
              sizes="(max-width: 1024px) 100vw, 840px"
              decoding="async"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors flex items-end justify-end p-4 pointer-events-none">
              <span className="px-3 py-1.5 rounded-full bg-[#0B0D10]/90 text-white font-mono text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity shadow-lg flex items-center gap-1.5">
                <Maximize2 className="w-3.5 h-3.5 text-[#D4F542]" aria-hidden="true" />
                Click to inspect full report
              </span>
            </div>
          </button>
        ) : (
          <div
            data-slot-id={slot.slotId}
            className="relative w-full min-h-[240px] sm:min-h-[300px] bg-white p-6 sm:p-8 flex items-center justify-center"
          >
            <div className="w-full h-full min-h-[190px] sm:min-h-[235px] rounded-2xl border border-dashed border-zinc-300 flex flex-col items-center justify-center text-center px-6 py-8 gap-2.5 bg-white">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700 font-mono text-[11px] font-semibold uppercase tracking-wider">
                <Camera className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                <span>Screenshot Slot #{slot.slotId}</span>
              </span>
              <p className="text-sm sm:text-base font-tight font-semibold text-zinc-800 max-w-md">
                {slot.title}
              </p>
              <p className="text-xs font-mono text-zinc-500">Reserved screenshot slot — {slot.dimensionHint}</p>
            </div>
          </div>
        )}

        {/* Caption Bar */}
        <figcaption className="px-4 sm:px-5 py-3 bg-[#0E1116] border-t border-white/[0.08] text-xs font-sans text-[#A8B0BC] leading-relaxed">
          {slot.caption}
        </figcaption>
      </figure>

      {/* Lightbox Modal when real screenshot is wired */}
      {isOpen && slot.src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={slot.title}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full rounded-2xl overflow-hidden bg-[#14161A] border border-white/20 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3 bg-[#0B0D10] border-b border-white/10">
              <span className="text-xs font-mono text-[#D4F542] font-semibold uppercase tracking-wider truncate">
                SLOT #{slot.slotId} · {slot.toolLabel}
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg bg-white/[0.08] hover:bg-[#D4F542] text-white hover:text-[#0B0D10] transition-colors cursor-pointer"
                aria-label="Close fullscreen preview"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative w-full aspect-[16/9] bg-white">
              <Image
                src={slot.src}
                alt={slot.title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
