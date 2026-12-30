"use client";

import Script from "next/script";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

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

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!GA_ID) return;

    const sendPageView = () => {
      trackEvent("page_view", {
        page_path: pathname,
        page_location: window.location.href,
        page_title: document.title,
      });
    };

    if (typeof window.gtag === "function") {
      sendPageView();
      return;
    }

    const timer = window.setTimeout(sendPageView, 1200);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!GA_ID) return;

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

  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}', { send_page_view: false });
        `}
      </Script>
    </>
  );
}
