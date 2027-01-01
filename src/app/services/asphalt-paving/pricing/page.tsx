import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection from "@/components/FaqSection";
import { AnswerBox, CtaBand, DataTable, LinkPills } from "@/components/ContentBlocks";
import {
  PRICING_PATH,
  pricingFactors,
  pricingFaqs,
  quoteTable,
} from "@/lib/pricing";
import { createServiceMetadata, serviceLd } from "@/lib/seo";
import { formatArabicDate } from "@/lib/site";
import { HiOutlineCheckCircle } from "react-icons/hi2";

const UPDATED = "2027-01-01";

export const metadata: Metadata = createServiceMetadata({
  title: "تكلفة سفلتة الطرق في جدة | عوامل التسعير وطلب عرض سعر — هدير الشرق",
  description:
    "ما الذي يحدد تكلفة سفلتة الطرق والمواقف في جدة؟ تعرف على عوامل التسعير وبنود عرض السعر وخطوات المعاينة، واطلب عرضاً مكتوباً لمشروعك من هدير الشرق.",
  path: PRICING_PATH,
  ogTitle: "تكلفة سفلتة الطرق في جدة",
  keywords: [
    "تكلفة سفلتة الطرق في جدة",
    "عرض سعر سفلتة",
    "تكلفة سفلتة مواقف السيارات",
    "عوامل تسعير الأسفلت",
  ],
});

const crumbs = [
  { name: "الرئيسية", href: "/" },
  { name: "خدماتنا", href: "/services" },
  { name: "سفلتة الطرق بجدة", href: "/services/asphalt-paving" },
  { name: "عوامل التسعير وعرض السعر", href: PRICING_PATH },
];

export default function PricingPage() {
  const jsonLd = serviceLd({
    serviceName: "سفلتة الطرق في جدة — طلب عرض سعر",
    description:
      "عوامل تسعير سفلتة الطرق والمواقف والصيانة في جدة، وبنود عرض السعر وخطوات طلبه.",
    path: PRICING_PATH,
    crumbs: crumbs.map((crumb) => ({ name: crumb.name, path: crumb.href })),
    faqs: pricingFaqs,
    images: ["/4.jpeg", "/5.jpeg"],
  });

  return (
    <div className="min-h-screen bg-asphalt-950 overflow-x-hidden relative text-white">
      <JsonLd data={jsonLd} />
      <Navbar />

      <main id="main" className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[...crumbs.slice(0, 2), { name: "سفلتة طرق بجدة", href: "/services/asphalt-paving" }, { name: "عرض السعر" }]} />

          <header className="mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-road-500/20 bg-road-500/10 px-3.5 py-1.5 text-xs font-semibold text-road-400 mb-4">
              السعر يُحدد بعد المعاينة
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6 text-balance">
              تكلفة سفلتة الطرق في جدة: كيف يُحسب سعر مشروعك؟
            </h1>

            <AnswerBox>
              تعتمد تكلفة سفلتة الطرق في جدة على مساحة المشروع، وسماكة الأسفلت ونوع الخلطة، وحالة الأرض والحاجة
              إلى حفر وبيسكورس، والمسافة من مصنع الخلط، والأعمال المساندة مثل التصريف والتخطيط. لذلك لا نعلن سعراً
              ثابتاً للمتر، بل نعاين الموقع ثم نقدم عرضاً مكتوباً يوضح الكميات والسماكات وسعر كل بند قبل بدء التنفيذ.
            </AnswerBox>

            <p className="text-xs sm:text-sm text-asphalt-400">
              آخر تحديث: <time dateTime={UPDATED}>{formatArabicDate(UPDATED)}</time>
            </p>
          </header>

          <section>
            <h2 className="text-2xl font-bold text-road-400 mb-2 text-balance">كيف يُقاس كل بند في عرض السعر؟</h2>
            <p className="text-sm text-asphalt-400 mb-2">
              استخدم هذا الجدول لمراجعة أي عرض يصلك والتأكد من أن كل بند مكتوب بوحدته وكميته.
            </p>
            <DataTable head={quoteTable.head} rows={quoteTable.rows} />
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-road-400 mb-2 text-balance">
              ما العوامل التي تحدد سعر مشروع السفلتة؟
            </h2>
            <p className="text-asphalt-300 leading-relaxed mb-6">
              فهم هذه العوامل يساعدك على مقارنة عروض الأسعار بموضوعية واختيار العرض الذي يحقق أفضل قيمة، وليس
              فقط أقل سعر.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pricingFactors.map((factor) => (
                <div key={factor.title} className="glass-card rounded-2xl border border-white/5 p-5 md:p-6">
                  <h3 className="text-base md:text-lg font-bold text-white mb-2 flex items-start gap-2">
                    <HiOutlineCheckCircle className="mt-1 h-5 w-5 shrink-0 text-road-400" aria-hidden="true" />
                    <span>{factor.title}</span>
                  </h3>
                  <p className="text-sm md:text-base text-asphalt-300 leading-relaxed">{factor.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-road-400 mb-5 text-balance">كيف تحصل على سعر نهائي دقيق؟</h2>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 list-none p-0">
              {[
                {
                  title: "1. طلب المعاينة",
                  text: "تواصل عبر الهاتف أو واتساب أو النموذج وحدد موقع المشروع ومساحته التقريبية.",
                },
                {
                  title: "2. المعاينة والرفع المساحي",
                  text: "نزور الموقع داخل جدة مجاناً ونفحص حالة الطبقة القائمة والمناسيب والميول والتصريف.",
                },
                {
                  title: "3. عرض سعر مكتوب",
                  text: "تستلم عرضاً مفصلاً يوضح البنود والسماكات والكميات والمدة الزمنية وشروط الضمان.",
                },
              ].map((step) => (
                <li key={step.title} className="glass-card rounded-2xl border border-white/5 p-5 md:p-6">
                  <h3 className="text-lg font-bold text-road-400 mb-2">{step.title}</h3>
                  <p className="text-sm md:text-base text-asphalt-300 leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <LinkPills
            title="تفاصيل الخدمة والمشاريع"
            items={[
              {
                label: "سفلتة الطرق بجدة — المواصفات وخطوات التنفيذ",
                href: "/services/asphalt-paving",
                description: "المواد والسماكات والمعدات والأسئلة الشائعة",
              },
              {
                label: "سفلتة مواقف السيارات",
                href: "/services/parking-paving",
                description: "السماكات والتخطيط والمصدات",
              },
              {
                label: "صيانة وإصلاح الطرق",
                href: "/services/road-maintenance",
                description: "ترميم الحفر وسد التشققات والكشط",
              },
              {
                label: "دليل تكلفة السفلتة 2026",
                href: "/blog/asphalt-paving-cost-jeddah-2026",
                description: "العوامل وكيف تقرأ عرض السعر",
              },
              {
                label: "مشروع سفلتة وحفريات 12 كم",
                href: "/projects/western-province",
                description: "دراسة حالة من مشاريعنا",
              },
              {
                label: "سفلتة الطرق في مكة المكرمة",
                href: "/locations/makkah",
                description: "نطاق خدماتنا في مكة",
              },
            ]}
          />

          <FaqSection
            items={pricingFaqs}
            title="الأسئلة الشائعة حول تكلفة السفلتة في جدة"
            intro="إجابات مباشرة عن أكثر ما يسأل عنه العملاء قبل طلب عرض السعر."
          />

          <CtaBand
            title="اطلب عرض سعر مكتوباً لمشروعك"
            text="معاينة مجانية داخل جدة، ورفع مساحي، وعرض سعر مفصل ببنود واضحة. أو اتصل بنا مباشرة على 0565633240."
            whatsappMessage="مرحباً، أرغب في عرض سعر لمشروع سفلتة."
          />

          <p className="mt-6 text-center text-xs text-asphalt-500">
            <Link href="/services/asphalt-paving" className="hover:text-road-400 transition-colors">
              العودة إلى صفحة سفلتة الطرق بجدة
            </Link>
          </p>
        </div>
      </main>

      <Footer />
      <FloatingButtons />
    </div>
  );
}
