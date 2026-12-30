"use client";

import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlinePhone } from "react-icons/hi2";
import { SITE, telHref, whatsappHref } from "@/lib/site";

const FALLBACK_MESSAGE =
  "مرحباً، أرسلت طلب عرض سعر عبر الموقع وأرغب في تأكيد الطلب.";

export default function ThankYouActions() {
  const [waUrl, setWaUrl] = useState(() => whatsappHref(FALLBACK_MESSAGE));

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const stored = sessionStorage.getItem("hadeer_lead_whatsapp");
        if (stored && stored.startsWith("https://wa.me/")) {
          setWaUrl(stored);
          sessionStorage.removeItem("hadeer_lead_whatsapp");
        }
      } catch {
        // Ignore storage access errors.
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-wrap justify-center gap-3">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white hover:bg-green-500 transition-all"
      >
        <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
        إرسال الطلب على واتساب
      </a>
      <a
        href={telHref(SITE.phones[0].intl)}
        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-road-500 to-road-600 px-6 py-3.5 text-sm font-bold text-asphalt-950 hover:from-road-400 hover:to-road-500 transition-all"
      >
        <HiOutlinePhone className="w-5 h-5" aria-hidden="true" />
        اتصل الآن: {SITE.phones[0].display}
      </a>
    </div>
  );
}
