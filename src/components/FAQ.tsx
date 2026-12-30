"use client";

import { translations, type Locale } from "@/lib/translations";
import SectionHeader from "@/components/SectionHeader";
import { useState } from "react";
import { HiChevronDown } from "react-icons/hi2";

export default function FAQ({ locale = "ar" }: { locale?: Locale }) {
  const t = translations[locale];
  const dir = t.dir;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      dir={dir}
      className="relative py-20 md:py-28 bg-asphalt-950"
    >
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="transition-all duration-700 opacity-100 translate-y-0">
          <SectionHeader
            badge={t.faq.badge}
            title={t.faq.title}
            titleHighlight={t.faq.titleHighlight}
            subtitle={t.faq.subtitle}
          />
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {t.faq.items.map((item, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl overflow-hidden transition-all duration-500 opacity-100 translate-y-0"
            >
              <button
                type="button"
                id={`faq-question-${i}`}
                aria-expanded={openIndex === i}
                aria-controls={`faq-answer-${i}`}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-start gap-4 hover:bg-white/5 transition-colors"
              >
                <span className="text-base md:text-lg font-bold text-white group-hover:text-road-400">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`w-8 h-8 rounded-lg bg-road-500/10 flex items-center justify-center text-road-500 transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`}
                >
                  <HiChevronDown className="w-5 h-5" />
                </span>
              </button>

              <div
                id={`faq-answer-${i}`}
                role="region"
                aria-labelledby={`faq-question-${i}`}
                hidden={openIndex !== i}
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === i ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="p-5 md:p-6 pt-0 text-asphalt-400 text-sm md:text-base leading-relaxed border-t border-white/5">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
