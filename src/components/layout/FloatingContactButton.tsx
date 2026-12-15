"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, X, Instagram } from "lucide-react";
import { trackContactChannel } from "@/lib/analytics";

const WHATSAPP_URL =
  "https://wa.me/917048617190?text=Hi%20Technavia%20Technology%2C%20I%27d%20like%20to%20discuss%20our%20search%20visibility%20and%20website%20growth%20goals.";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

/**
 * Sticky bottom-right floating contact launcher (visible across desktop & mobile).
 * Expands to reveal direct Call, WhatsApp, and Instagram channels.
 */
export function FloatingContactButton() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)]"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-end gap-2.5"
          >
            <a
              href="tel:+917048617190"
              onClick={() => {
                trackContactChannel({ channel: "phone", location: "floating_button" });
                setIsOpen(false);
              }}
              className="min-h-[48px] px-4 py-2.5 rounded-full bg-[#14161A] border border-[#D4F542]/40 hover:border-[#D4F542] text-[#F8F8F5] shadow-[0_12px_30px_rgba(0,0,0,0.75)] flex items-center gap-3 text-sm font-tight font-medium transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#D4F542]" aria-hidden="true" />
              <span>Call Us</span>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackContactChannel({ channel: "whatsapp", location: "floating_button" });
                setIsOpen(false);
              }}
              className="min-h-[48px] px-4 py-2.5 rounded-full bg-[#14161A] border border-[#D4F542]/40 hover:border-[#D4F542] text-[#F8F8F5] shadow-[0_12px_30px_rgba(0,0,0,0.75)] flex items-center gap-3 text-sm font-tight font-medium transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#D4F542]" />
              <span>WhatsApp</span>
            </a>

            <a
              href="https://www.instagram.com/technavia/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackContactChannel({ channel: "instagram", location: "floating_button" });
                setIsOpen(false);
              }}
              className="min-h-[48px] px-4 py-2.5 rounded-full bg-[#14161A] border border-[#D4F542]/40 hover:border-[#D4F542] text-[#F8F8F5] shadow-[0_12px_30px_rgba(0,0,0,0.75)] flex items-center gap-3 text-sm font-tight font-medium transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 text-[#D4F542]" aria-hidden="true" />
              <span>Instagram</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Round Floating Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close quick contact options" : "Open quick contact options"}
        className="relative w-14 h-14 rounded-full bg-[#D4F542] text-[#0B0D10] flex items-center justify-center shadow-[0_0_24px_rgba(212,245,66,0.45),0_12px_28px_rgba(0,0,0,0.7)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
      >
        {!isOpen && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-[#D4F542] animate-ping opacity-45 pointer-events-none"
          />
        )}
        <span
          className={`transition-transform duration-200 ${isOpen ? "rotate-90" : "rotate-0"}`}
        >
          {isOpen ? (
            <X className="w-6 h-6 stroke-[2.2]" aria-hidden="true" />
          ) : (
            <Phone className="w-6 h-6 stroke-[2.2]" aria-hidden="true" />
          )}
        </span>
      </button>
    </div>
  );
}

export default FloatingContactButton;
