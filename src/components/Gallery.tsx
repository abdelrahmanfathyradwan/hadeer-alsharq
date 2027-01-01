"use client";

import Image from "next/image";
import { useState } from "react";
import { translations, type Locale } from "@/lib/translations";
import SectionHeader from "@/components/SectionHeader";
import {
  HiMagnifyingGlassPlus,
  HiStar,
  HiChevronDown,
  HiXMark,
  HiChevronLeft,
  HiChevronRight,
} from "react-icons/hi2";

const allImages = [1, 2, 3, 4, 5, 6, ...Array.from({ length: 20 }, (_, i) => i + 10)];

const imageAlts: Record<number, string> = {
  1: "طاقم فرش أسفلت أثناء العمل — هدير الشرق",
  2: "مدحلة تدمك أسفلت جديد بجوار حواجز — هدير الشرق",
  3: "طريق بعد فرش الأسفلت — هدير الشرق",
  4: "عمال ومعدات دمك في موقع طريق — هدير الشرق",
  5: "شارع بعد رصف الأسفلت — هدير الشرق",
  6: "طريق مسفلت مع فتحة تصريف — هدير الشرق",
  10: "شاحنة رش مواد لاصقة MC1 وRC2 — هدير الشرق",
  11: "علامات سرعة 30 وكلمة SLOW على الطريق — هدير الشرق",
  12: "ممر مشاة مضاء ليلاً — هدير الشرق",
  13: "خطوط عبور مشاة بيضاء — هدير الشرق",
  14: "طريق ممتد بعد السفلتة — هدير الشرق",
  15: "مداحل وشاحنة في ساحة رصف — هدير الشرق",
  16: "فراشة أسفلت وعمال أثناء الفرش — هدير الشرق",
  17: "ماكينة كشط أسفلت — هدير الشرق",
  18: "مدحلة حديدية على سطح أسفلت — هدير الشرق",
  19: "مداحل مطاطية أثناء الدمك — هدير الشرق",
  20: "شاحنة توريد وفراشة أسفلت — هدير الشرق",
  21: "مدحلة وعامل على طبقة أسفلت جديدة — هدير الشرق",
  22: "معدات فوق سطح أسفلت مكشوط — هدير الشرق",
  23: "أرض مسوّاة قبل الرصف — هدير الشرق",
  24: "ممر ملون بالأحمر والأصفر — هدير الشرق",
  25: "موقف سيارات بعد التخطيط — هدير الشرق",
  26: "ممر مشاة على أسفلت جديد — هدير الشرق",
  27: "مداحل مطاطية وحديدية في الموقع — هدير الشرق",
  28: "ماكينة تعمل بجوار خط الطريق — هدير الشرق",
  29: "عامل يفحص طريقاً بعد الرصف — هدير الشرق",
};

export default function Gallery({ locale = "ar" }: { locale?: Locale }) {
  const t = translations[locale];
  const dir = t.dir;
  const [showAll, setShowAll] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const showNext = (step: 1 | -1) =>
    setLightbox((current) =>
      current === null ? null : allImages[(allImages.indexOf(current) + step + allImages.length) % allImages.length],
    );

  const visibleImages = showAll ? allImages : allImages.slice(0, 12);

  return (
    <section
      id="gallery"
      dir={dir}
      className="relative py-20 md:py-28 bg-asphalt-950"
    >
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="transition-all duration-700 opacity-100 translate-y-0">
          <SectionHeader
            badge={t.gallery.badge}
            title={t.gallery.title}
            titleHighlight={t.gallery.titleHighlight}
            subtitle={t.gallery.subtitle}
          />
        </div>

        {/* Featured Row - 3 large images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-3 md:mb-4 transition-all duration-700 delay-200 opacity-100 translate-y-0">
          {[6, 3, 15].map((imgNum, i) => (
            <div
              key={imgNum}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer group"
              onClick={() => setLightbox(imgNum)}
            >
              <Image
                src={`/${imgNum}.jpeg`}
                alt={imageAlts[imgNum]}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
                loading={i === 0 ? "eager" : "lazy"}
              />
              <div className="absolute inset-0 bg-asphalt-950/20 group-hover:bg-asphalt-950/40 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 rounded-full bg-road-500/80 flex items-center justify-center backdrop-blur-sm">
                  <HiMagnifyingGlassPlus className="w-6 h-6 text-asphalt-950" />
                </div>
              </div>
              {i === 0 && (
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-3 py-1 bg-road-500/90 text-asphalt-950 text-xs font-bold rounded-full">
                  <HiStar className="w-3.5 h-3.5" />
                  <span>Featured</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-3">
          {visibleImages
            .filter((n) => ![6, 3, 15].includes(n))
            .map((imgNum) => (
              <div
                key={imgNum}
                className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group transition-all duration-500 opacity-100 scale-100"
                onClick={() => setLightbox(imgNum)}
              >
                <Image
                  src={`/${imgNum}.jpeg`}
                  alt={imageAlts[imgNum]}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-asphalt-950/10 group-hover:bg-asphalt-950/40 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <HiMagnifyingGlassPlus className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Show all button */}
        {!showAll && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 px-6 py-3 border border-road-500/30 text-road-400 font-semibold text-sm rounded-xl hover:bg-road-500/10 hover:border-road-500/50 transition-all duration-300"
            >
              {t.projects.viewAll}
              <HiChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-asphalt-950/95 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 md:top-8 md:right-8 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            onClick={() => setLightbox(null)}
          >
            <HiXMark className="w-6 h-6" />
          </button>
          <div className="relative w-full max-w-5xl aspect-[4/3] rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <Image
              src={`/${lightbox}.jpeg`}
              alt={imageAlts[lightbox]}
              fill
              className="object-contain"
              sizes="90vw"
              quality={90}
            />
          </div>
          {/* Nav buttons */}
          <button
            className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              showNext(-1);
            }}
          >
            <HiChevronLeft className="w-5 h-5" />
          </button>
          <button
            className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              showNext(1);
            }}
          >
            <HiChevronRight className="w-5 h-5" />
          </button>
          {/* Image counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-asphalt-950/70 backdrop-blur-sm rounded-full text-sm text-white/70">
            {allImages.indexOf(lightbox) + 1} / {allImages.length}
          </div>
        </div>
      )}
    </section>
  );
}
