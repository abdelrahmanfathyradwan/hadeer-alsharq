"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

/** Google Tag Manager container; it loads GA4 (G-76HYHYPTH8) and records page views itself. */
const GTM_ID = "GTM-MZ9NVV7M";

export default function Analytics() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const label = link.getAttribute("aria-label") || link.textContent?.trim().slice(0, 80) || "link";

      if (href.startsWith("tel:")) {
        trackEvent("call_click", { link_phone: href.replace("tel:", ""), link_label: label });
      } else if (href.includes("wa.me")) {
        trackEvent("whatsapp_click", { link_label: label, page_path: window.location.pathname });
      } else if (href.includes("maps.google.com") || href.includes("google.com/maps")) {
        trackEvent("maps_click", { link_label: label });
      } else if (href.startsWith("/services") || href.startsWith("/projects")) {
        trackEvent("cta_click", { link_url: href, link_label: label });
      }
    }

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return (
    <>
      <Script id="google-tag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          gtag('js', new Date());
        `}
      </Script>
      <Script
        id="google-tag"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}
