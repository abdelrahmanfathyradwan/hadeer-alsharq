"use client";

import { useState, useEffect } from "react";
import { translations, type Locale } from "@/lib/translations";
import { DEFAULT_WHATSAPP_MESSAGE, whatsappHref } from "@/lib/site";
import { HiPhone, HiChevronUp } from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";

export default function FloatingButtons({ locale = "ar" }: { locale?: Locale }) {
  const t = translations[locale];
  const dir = t.dir;
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div dir={dir} className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
      {/* Mobile sticky bottom bar */}
      <div className="md:hidden pointer-events-auto">
        <div className="bg-asphalt-950/95 backdrop-blur-xl border-t border-white/5 px-4 py-3 flex gap-2">
          <a
            href="tel:0565633240"
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-road-500 to-road-600 text-asphalt-950 font-bold text-sm rounded-xl"
          >
            <HiPhone className="w-4 h-4" />
            {t.cta.callNow}
          </a>
          <a
            href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-600 text-white font-bold text-sm rounded-xl"
          >
            <FaWhatsapp className="w-4 h-4" />
            {t.cta.whatsapp}
          </a>
        </div>
      </div>

      {/* Desktop floating buttons */}
      <div className="hidden md:block">
        {/* WhatsApp button */}
        <a
          href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className={`pointer-events-auto fixed ${
            dir === "rtl" ? "left-6" : "right-6"
          } bottom-6 w-14 h-14 bg-green-600 hover:bg-green-500 rounded-full flex items-center justify-center shadow-xl shadow-green-600/30 hover:scale-110 transition-all duration-300 animate-pulse-glow group`}
          aria-label="WhatsApp"
        >
          <FaWhatsapp className="w-7 h-7 text-white" />
          {/* Tooltip */}
          <span className={`absolute ${dir === "rtl" ? "right-full mr-3" : "left-full ml-3"} whitespace-nowrap px-3 py-1.5 bg-asphalt-800 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}>
            {t.cta.whatsapp}
          </span>
        </a>

        {/* Phone button */}
        <a
          href="tel:0565633240"
          className={`pointer-events-auto fixed ${
            dir === "rtl" ? "left-6" : "right-6"
          } bottom-24 w-14 h-14 bg-gradient-to-br from-road-500 to-road-600 hover:from-road-400 hover:to-road-500 rounded-full flex items-center justify-center shadow-xl shadow-road-500/30 hover:scale-110 transition-all duration-300 group`}
          aria-label="Call"
        >
          <HiPhone className="w-6 h-6 text-asphalt-950" />
          <span className={`absolute ${dir === "rtl" ? "right-full mr-3" : "left-full ml-3"} whitespace-nowrap px-3 py-1.5 bg-asphalt-800 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}>
            {t.cta.callNow}
          </span>
        </a>

        {/* Scroll to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`pointer-events-auto fixed ${
            dir === "rtl" ? "left-6" : "right-6"
          } bottom-[168px] w-10 h-10 bg-asphalt-800/80 hover:bg-asphalt-700 border border-white/10 rounded-full flex items-center justify-center text-white transition-all duration-300 ${
            showScroll ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
          }`}
          aria-label="Scroll to top"
        >
          <HiChevronUp className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
