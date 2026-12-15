export const GA4_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-2GHV7B08NV";

export const CLARITY_PROJECT_ID =
  process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || "zta43fjc0n";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

export function trackPageView(url: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "page_view", {
    page_path: url,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackGenerateLead({
  formName,
  service,
  sourcePage,
}: {
  formName: string;
  service: string;
  sourcePage: string;
}) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", {
      form_name: formName,
      service_interest: service,
      source_page: sourcePage,
    });
  }
  if (typeof window.clarity === "function") {
    window.clarity("set", "lead_service", service);
    window.clarity("set", "lead_source", sourcePage);
    window.clarity("event", "generate_lead");
  }
}

export function trackContactChannel({
  channel,
  location,
}: {
  channel: "phone" | "whatsapp" | "instagram" | "email";
  location: string;
}) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", "contact", {
      contact_method: channel,
      location,
    });
  }
  if (typeof window.clarity === "function") {
    window.clarity("event", `contact_${channel}`);
  }
}

export function trackPlanSelect({
  planId,
  planName,
}: {
  planId: string;
  planName: string;
}) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", "select_item", {
      item_list_name: "Pricing Packages",
      item_id: planId,
      item_name: planName,
    });
  }
  if (typeof window.clarity === "function") {
    window.clarity("set", "selected_plan", planId);
    window.clarity("event", `select_plan_${planId}`);
  }
}
