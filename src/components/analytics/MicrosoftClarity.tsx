"use client";

import Script from "next/script";
import { CLARITY_PROJECT_ID } from "@/lib/analytics";

/**
 * Loads Microsoft Clarity (`zta43fjc0n`) after hydration:
 * initializes the async `window.clarity` command queue first, then loads `clarity.ms/tag/<id>`.
 */
export function MicrosoftClarity() {
  return (
    <>
      <Script
        id="ms-clarity-queue"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments);};`,
        }}
      />
      <Script
        id="ms-clarity-tag"
        src={`https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}
