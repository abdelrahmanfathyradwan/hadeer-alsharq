"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { trackEvent } from "@/components/Analytics";
import { whatsappHref } from "@/lib/site";

const CITIES = ["جدة", "مكة المكرمة", "الطائف", "حائل", "مدينة أخرى"];
const SERVICES = [
  "سفلتة طرق",
  "سفلتة مواقف سيارات",
  "صيانة وإصلاح طرق",
  "أعمال البنية التحتية",
  "استفسار عن الأسعار",
  "أخرى",
];

type FormValues = {
  name: string;
  phone: string;
  city: string;
  service: string;
  area: string;
  message: string;
  website: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  phone: "",
  city: "جدة",
  service: "سفلتة طرق",
  area: "",
  message: "",
  website: "",
};

function normalizePhone(raw: string): string | null {
  const arabicDigits = "٠١٢٣٤٥٦٧٨٩";
  const western = raw.replace(/[٠-٩]/g, (digit) => String(arabicDigits.indexOf(digit)));
  const digits = western.replace(/[^\d+]/g, "");
  if (/^05\d{8}$/.test(digits)) return `966${digits.slice(1)}`;
  if (/^\+9665\d{8}$/.test(digits)) return digits.slice(1);
  if (/^009665\d{8}$/.test(digits)) return digits.slice(2);
  if (/^9665\d{8}$/.test(digits)) return digits;
  return null;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 3) errors.name = "يرجى كتابة الاسم الكامل (3 أحرف على الأقل).";
  if (!normalizePhone(values.phone)) errors.phone = "يرجى إدخال رقم جوال سعودي صحيح يبدأ بـ 05.";
  if (values.area && (Number.isNaN(Number(values.area)) || Number(values.area) <= 0)) {
    errors.area = "المساحة يجب أن تكون رقماً موجباً.";
  }
  return errors;
}

const inputClass =
  "w-full rounded-xl border border-white/10 bg-asphalt-900 px-4 py-3 text-sm text-white placeholder:text-asphalt-500 focus:border-road-500 focus:outline-none";

export default function LeadForm() {
  const router = useRouter();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const update = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (values.website) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(`lead-${firstField}`)?.focus();
      return;
    }

    const phone = normalizePhone(values.phone);
    setSubmitting(true);

    const lines = [
      "طلب عرض سعر جديد من الموقع",
      `الاسم: ${values.name.trim()}`,
      `الجوال: ${phone}`,
      `المدينة: ${values.city}`,
      `الخدمة: ${values.service}`,
      values.area ? `المساحة التقديرية: ${values.area} م²` : null,
      values.message.trim() ? `تفاصيل المشروع: ${values.message.trim()}` : null,
    ].filter(Boolean);

    trackEvent("generate_lead", {
      service: values.service,
      city: values.city,
      method: "whatsapp_form",
    });

    const waUrl = whatsappHref(lines.join("\n"));
    try {
      sessionStorage.setItem("hadeer_lead_whatsapp", waUrl);
    } catch {
      // Storage may be unavailable in private mode; the thank-you page falls back to the default link.
    }

    try {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } catch {
      // Popup blocked: the thank-you page still offers a direct WhatsApp button.
    }
    router.push("/thank-you");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="glass-card rounded-3xl border border-white/10 p-6 md:p-8">
      <h2 className="text-xl md:text-2xl font-bold text-white mb-1">اطلب عرض سعر أو معاينة</h2>
      <p className="text-sm text-asphalt-400 mb-6">
        املأ البيانات وسيتم تجهيز رسالة واتساب جاهزة لفريقنا، ونعود إليك خلال ساعات العمل.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="lead-name" className="mb-2 block text-sm font-semibold text-asphalt-200">
            الاسم الكامل <span className="text-road-400">*</span>
          </label>
          <input
            id="lead-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="مثال: محمد الأحمدي"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "lead-name-error" : undefined}
            className={inputClass}
            required
          />
          {errors.name && (
            <p id="lead-name-error" role="alert" className="mt-1.5 text-xs text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="lead-phone" className="mb-2 block text-sm font-semibold text-asphalt-200">
            رقم الجوال <span className="text-road-400">*</span>
          </label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder="05XXXXXXXX"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "lead-phone-error" : undefined}
            className={`${inputClass} text-start`}
            required
          />
          {errors.phone && (
            <p id="lead-phone-error" role="alert" className="mt-1.5 text-xs text-red-400">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="lead-city" className="mb-2 block text-sm font-semibold text-asphalt-200">
            المدينة
          </label>
          <select
            id="lead-city"
            name="city"
            value={values.city}
            onChange={(event) => update("city", event.target.value)}
            className={inputClass}
          >
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="lead-service" className="mb-2 block text-sm font-semibold text-asphalt-200">
            الخدمة المطلوبة
          </label>
          <select
            id="lead-service"
            name="service"
            value={values.service}
            onChange={(event) => update("service", event.target.value)}
            className={inputClass}
          >
            {SERVICES.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="lead-area" className="mb-2 block text-sm font-semibold text-asphalt-200">
            المساحة التقديرية (م²) <span className="font-normal text-asphalt-500">اختياري</span>
          </label>
          <input
            id="lead-area"
            name="area"
            type="number"
            inputMode="numeric"
            min={1}
            placeholder="مثال: 300"
            value={values.area}
            onChange={(event) => update("area", event.target.value)}
            aria-invalid={Boolean(errors.area)}
            aria-describedby={errors.area ? "lead-area-error" : undefined}
            className={inputClass}
          />
          {errors.area && (
            <p id="lead-area-error" role="alert" className="mt-1.5 text-xs text-red-400">
              {errors.area}
            </p>
          )}
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="lead-website">الموقع الإلكتروني</label>
          <input
            id="lead-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => update("website", event.target.value)}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="lead-message" className="mb-2 block text-sm font-semibold text-asphalt-200">
          تفاصيل المشروع <span className="font-normal text-asphalt-500">اختياري</span>
        </label>
        <textarea
          id="lead-message"
          name="message"
          rows={4}
          placeholder="اذكر نوع المشروع وموقعه التقريبي وأي تفاصيل تساعدنا في التسعير..."
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-road-500 to-road-600 px-6 py-4 text-base font-bold text-asphalt-950 hover:from-road-400 hover:to-road-500 transition-all disabled:opacity-60 sm:w-auto"
      >
        <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
        {submitting ? "جارٍ التحويل إلى واتساب..." : "أرسل الطلب عبر واتساب"}
      </button>
      <p className="mt-3 text-xs text-asphalt-400 leading-relaxed">
        بالضغط على الإرسال سيُفتح واتساب برسالة جاهزة تحتوي بياناتك، ويمكنك تعديلها أو إرسالها مباشرة.
        بيانات النموذج لا تُخزن على الموقع.
      </p>
    </form>
  );
}
