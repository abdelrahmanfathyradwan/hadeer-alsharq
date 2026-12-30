"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { pricingCalculatorOptions } from "@/lib/pricing";
import { whatsappHref } from "@/lib/site";

const QUICK_AREAS = [100, 200, 500, 1000];

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(Math.round(value));
}

export default function PriceCalculator() {
  const [scopeId, setScopeId] = useState(pricingCalculatorOptions[0].id);
  const [areaInput, setAreaInput] = useState("200");

  const scope = useMemo(
    () => pricingCalculatorOptions.find((option) => option.id === scopeId) ?? pricingCalculatorOptions[0],
    [scopeId]
  );

  const area = Number(areaInput.replace(/[^\d.]/g, ""));
  const areaValid = Number.isFinite(area) && area >= 20 && area <= 100000;
  const low = areaValid ? area * scope.low : 0;
  const high = areaValid ? area * scope.high : 0;

  const message = areaValid
    ? `مرحباً، أحسب تقديراً لمشروع سفلتة:\nالنوع: ${scope.label}\nالمساحة: ${formatNumber(area)} م²\nالنطاق التقديري: ${formatNumber(low)} – ${formatNumber(high)} ريال (غير شامل الضريبة)\nأرغب في معاينة وعرض سعر نهائي.`
    : "مرحباً، أرغب في عرض سعر لمشروع سفلتة.";

  return (
    <div className="glass-card rounded-3xl border border-road-500/20 p-6 md:p-8">
      <h3 className="text-xl md:text-2xl font-bold text-white mb-1">حاسبة التكلفة التقديرية</h3>
      <p className="text-sm text-asphalt-400 mb-6">
        أدخل نوع العمل والمساحة لتحصل على نطاق سعري استرشادي خلال ثوانٍ.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="calc-scope" className="mb-2 block text-sm font-semibold text-asphalt-200">
            نوع العمل
          </label>
          <select
            id="calc-scope"
            value={scopeId}
            onChange={(event) => setScopeId(event.target.value)}
            className="w-full rounded-xl border border-white/10 bg-asphalt-900 px-4 py-3 text-sm text-white focus:border-road-500 focus:outline-none"
          >
            {pricingCalculatorOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label} ({option.low}–{option.high} ر.س / م²)
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs text-asphalt-400">{scope.description}</p>
        </div>

        <div>
          <label htmlFor="calc-area" className="mb-2 block text-sm font-semibold text-asphalt-200">
            المساحة (متر مربع)
          </label>
          <input
            id="calc-area"
            type="number"
            inputMode="numeric"
            min={20}
            max={100000}
            step={10}
            value={areaInput}
            onChange={(event) => setAreaInput(event.target.value)}
            aria-invalid={!areaValid}
            aria-describedby="calc-area-help"
            className="w-full rounded-xl border border-white/10 bg-asphalt-900 px-4 py-3 text-sm text-white focus:border-road-500 focus:outline-none"
          />
          <p id="calc-area-help" className={`mt-2 text-xs ${areaValid ? "text-asphalt-400" : "text-red-400"}`}>
            {areaValid ? "الحد الأدنى للحساب 20 م²." : "أدخل مساحة صحيحة بين 20 و100,000 متر مربع."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {QUICK_AREAS.map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => setAreaInput(String(quick))}
                className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-semibold text-asphalt-300 hover:border-road-500/40 hover:text-road-400 transition-colors"
              >
                {quick} م²
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-7 rounded-2xl border border-road-500/25 bg-road-500/[0.07] p-5 md:p-6" aria-live="polite">
        {areaValid ? (
          <>
            <div className="text-xs font-semibold text-road-400 mb-2">النطاق التقديري لمشروعك</div>
            <div className="text-2xl md:text-3xl font-extrabold text-white" dir="rtl">
              {formatNumber(low)} – {formatNumber(high)}{" "}
              <span className="text-base md:text-lg font-bold text-road-400">ريال سعودي</span>
            </div>
            <p className="mt-2 text-xs text-asphalt-400 leading-relaxed">
              تقدير استرشادي غير شامل ضريبة القيمة المضافة 15%. السعر النهائي يُحدد بعد المعاينة الميدانية
              ومراجعة حالة الموقع والسماكات والكميات.
            </p>
          </>
        ) : (
          <p className="text-sm text-asphalt-300">أدخل مساحة صحيحة لعرض النطاق التقديري.</p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={whatsappHref(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white hover:bg-green-500 transition-all"
        >
          <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
          أرسل التقدير على واتساب
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-asphalt-200 hover:border-road-500/30 hover:text-road-400 transition-all"
        >
          اطلب معاينة مجانية
        </Link>
      </div>
    </div>
  );
}
