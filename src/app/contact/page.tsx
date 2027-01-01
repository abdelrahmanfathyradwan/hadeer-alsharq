import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import LeadForm from "@/components/LeadForm";
import { AnswerBox } from "@/components/ContentBlocks";
import { createPageMetadata, jsonLdGraph, breadcrumbLd, organizationLd } from "@/lib/seo";
import { legalRecords } from "@/lib/company";
import { SITE, absoluteUrl, telHref, whatsappHref } from "@/lib/site";
import {
  HiOutlineClock,
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineShieldCheck,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";

export const metadata: Metadata = createPageMetadata({
  title: "تواصل معنا | مقاول أسفلت في جدة — هدير الشرق",
  description:
    "تواصل مع شركة هدير الشرق للمقاولات العامة بجدة: هاتف 0565633240، واتساب مباشر، نموذج طلب معاينة وعرض سعر، والعنوان حي المروة جدة. خدمة على مدار الساعة.",
  path: "/contact",
  ogEyebrow: "تواصل معنا — هدير الشرق",
  ogTitle: "اطلب معاينة وعرض سعر لمشروعك",
  keywords: ["رقم مقاول أسفلت جدة", "تواصل مقاول أسفلت", "طلب عرض سعر سفلتة"],
});

const contactCards = [
  {
    label: SITE.phones[0].label,
    value: SITE.phones[0].display,
    href: telHref(SITE.phones[0].intl),
    icon: <HiOutlinePhone className="w-5 h-5" aria-hidden="true" />,
    ltr: true,
  },
  {
    label: SITE.phones[1].label,
    value: SITE.phones[1].display,
    href: telHref(SITE.phones[1].intl),
    icon: <HiOutlinePhone className="w-5 h-5" aria-hidden="true" />,
    ltr: true,
  },
  {
    label: "واتساب مباشر",
    value: SITE.phones[0].display,
    href: whatsappHref("مرحباً، أرغب في الاستفسار عن خدمات هدير الشرق للمقاولات."),
    icon: <FaWhatsapp className="w-5 h-5" aria-hidden="true" />,
    ltr: true,
    external: true,
  },
];

export default function ContactPage() {
  const jsonLd = jsonLdGraph([
    {
      "@type": "ContactPage",
      "@id": `${absoluteUrl("/contact")}#webpage`,
      url: absoluteUrl("/contact"),
      name: "تواصل معنا — شركة هدير الشرق للمقاولات العامة",
      description:
        "بيانات التواصل مع شركة هدير الشرق: الهاتف، واتساب، العنوان في حي المروة جدة، ونموذج طلب عرض سعر.",
      inLanguage: "ar-SA",
      mainEntity: { "@id": `${SITE.url}/#organization` },
      isPartOf: { "@id": `${SITE.url}/#website` },
    },
    organizationLd(),
    breadcrumbLd([
      { name: "الرئيسية", path: "/" },
      { name: "تواصل معنا", path: "/contact" },
    ]),
  ]);

  return (
    <div className="min-h-screen bg-asphalt-950 overflow-x-hidden relative text-white">
      <JsonLd data={jsonLd} />
      <Navbar />

      <main id="main" className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "الرئيسية", href: "/" }, { name: "تواصل معنا" }]} />

          <header className="mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-road-500/20 bg-road-500/10 px-3.5 py-1.5 text-xs font-semibold text-road-400 mb-4">
              <HiOutlineMapPin className="w-4 h-4" aria-hidden="true" />
              جدة • مكة المكرمة • الطائف • حائل
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6 text-balance">
              تواصل معنا: اطلب معاينة مجانية وعرض سعر مكتوب
            </h1>
            <AnswerBox>
              للتواصل مع شركة هدير الشرق للمقاولات العامة اتصل على 0565633240 أو 0568515785، أو أرسل طلبك عبر
              واتساب أو النموذج أدناه. مقرنا حي المروة، جدة 23541، ونعمل على مدار الساعة. المعاينة والرفع
              المساحي مجانيان داخل جدة، ويُقدَّم عرض السعر بعدها ببنود واضحة.
            </AnswerBox>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-3">
              <LeadForm />
            </div>

            <aside className="lg:col-span-2 space-y-4">
              <div className="glass-card rounded-2xl border border-white/5 p-5 md:p-6">
                <h2 className="text-lg font-bold text-white mb-4">بيانات التواصل المباشر</h2>
                <ul className="space-y-4 list-none p-0 m-0">
                  {contactCards.map((card) => (
                    <li key={card.label}>
                      <a
                        href={card.href}
                        {...(card.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex items-center gap-3"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-road-500/10 text-road-500 group-hover:bg-road-500/20 transition-colors">
                          {card.icon}
                        </span>
                        <span>
                          <span className="block text-xs text-asphalt-400">{card.label}</span>
                          <span
                            className="block text-base font-bold text-white group-hover:text-road-400 transition-colors"
                            dir={card.ltr ? "ltr" : "rtl"}
                          >
                            {card.value}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-card rounded-2xl border border-white/5 p-5 md:p-6">
                <h2 className="text-lg font-bold text-white mb-4">العنوان وساعات العمل</h2>
                <ul className="space-y-4 list-none p-0 m-0 text-sm">
                  <li className="flex items-start gap-3">
                    <HiOutlineMapPin className="mt-0.5 h-5 w-5 shrink-0 text-road-400" aria-hidden="true" />
                    <span className="text-asphalt-200 leading-relaxed">
                      <span className="block font-semibold text-white mb-0.5">المقر الرئيسي</span>
                      {SITE.address.full}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <HiOutlineClock className="mt-0.5 h-5 w-5 shrink-0 text-road-400" aria-hidden="true" />
                    <span className="text-asphalt-200 leading-relaxed">
                      <span className="block font-semibold text-white mb-0.5">ساعات العمل</span>
                      {SITE.hours}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <HiOutlineShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-road-400" aria-hidden="true" />
                    <span className="text-asphalt-200 leading-relaxed">
                      <span className="block font-semibold text-white mb-0.5">بيانات الشركة</span>
                      {legalRecords.length > 0
                        ? legalRecords.map((record) => `${record.label}: ${record.value}`).join(" • ")
                        : "شركة هدير الشرق للمقاولات العامة. اطلب بيانات السجل التجاري والرقم الضريبي قبل التعاقد."}
                    </span>
                  </li>
                </ul>
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-xl border border-road-500/20 bg-road-500/10 px-4 py-3 text-sm font-bold text-road-400 hover:bg-road-500/20 transition-colors"
                >
                  افتح الموقع على خرائط Google
                </a>
              </div>
            </aside>
          </div>

          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-2 text-balance">موقعنا على الخريطة</h2>
            <p className="text-sm text-asphalt-400 mb-4">
              {SITE.address.full}
            </p>
            <div className="overflow-hidden rounded-2xl border border-white/10 h-80 md:h-96">
              <iframe
                src={SITE.mapEmbedUrl}
                title="موقع شركة هدير الشرق للمقاولات العامة على خريطة Google — حي المروة جدة"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <FloatingButtons />
    </div>
  );
}
