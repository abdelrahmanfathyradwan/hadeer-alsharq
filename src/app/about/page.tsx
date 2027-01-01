import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection from "@/components/FaqSection";
import { AnswerBox, CtaBand, LinkPills } from "@/components/ContentBlocks";
import { createPageMetadata, jsonLdGraph, breadcrumbLd, faqLd, organizationLd } from "@/lib/seo";
import { SITE, absoluteUrl, telHref, whatsappHref } from "@/lib/site";
import { COMPANY, legalRecords } from "@/lib/company";
import { citiesData } from "@/lib/locations";
import { servicesData } from "@/lib/services";
import {
  HiOutlineAcademicCap,
  HiOutlineCog6Tooth,
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineShieldCheck,
  HiOutlineStar,
  HiOutlineUsers,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";

export const metadata: Metadata = createPageMetadata({
  title: "من نحن | شركة هدير الشرق للمقاولات العامة بجدة",
  description:
    "تعرف على شركة هدير الشرق للمقاولات العامة بجدة: أكثر من 15 عاماً وخبرة 200+ مشروع في سفلتة الطرق والبنية التحتية، معداتنا، منهجية الجودة، ومعاييرنا الفنية.",
  path: "/about",
  ogEyebrow: "من نحن — هدير الشرق",
  ogTitle: "15 عاماً في بناء طرق جدة",
  keywords: ["شركة مقاولات جدة", "هدير الشرق للمقاولات", "مقاول أسفلت معتمد", "من نحن"],
});

const faqs = [
  {
    q: "كم سنة خبرة لدى شركة هدير الشرق؟",
    a: "خبرة الشركة تتجاوز 15 عاماً في تنفيذ مشاريع سفلتة الطرق والبنية التحتية وصيانة الشوارع، مع أكثر من 200 مشروع منفذ وأكثر من 50 شريكاً من القطاعين الحكومي والخاص.",
  },
  {
    q: "ما المدن التي تخدمها الشركة؟",
    a: "يقع المقر الرئيسي في جدة بحي المروة، ونقدم خدماتنا في جدة ومكة المكرمة والطائف، وندرس مشاريع حائل بحسب حجم المشروع وجدوله الزمني.",
  },
  {
    q: "هل تقدم الشركة ضماناً على أعمالها؟",
    a: "نلتزم بشروط الضمان المتفق عليها في العقد، والتي تغطي مطابقة التنفيذ للمواصفات واختبارات الدمك والكثافة وأعمال المعالجة عند ظهور ملاحظات ناتجة عن التنفيذ.",
  },
];

const stats = [
  { value: "+15", label: "سنة خبرة في قطاع الطرق" },
  { value: "+200", label: "مشروع منفذ في المملكة" },
  { value: "+50", label: "شريك من القطاعين العام والخاص" },
  { value: "24/7", label: "استجابة للطوارئ والاستفسارات" },
];

const capabilities = [
  { title: "الفرش والرصف", text: "فراشات أسفلت آلية وفراشات صغيرة للمساحات الضيقة والمداخل." },
  { title: "الدمك والكثافة", text: "مداحل حديدية ومطاطية وضواغط يدوية مع اختبارات كثافة معملية لكل طبقة." },
  { title: "الحفر والكشط", text: "حفارات هيدروليكية وشاحنات قلاب وماكينات كشط Cold Planer للمنسوب الثابت." },
  { title: "البنية التحتية", text: "معدات تمديد ودمك شبكات HDPE وPVC وتركيب المناهل وقنوات التصريف." },
  { title: "التخطيط والدهانات", text: "ماكينات دهان حراري للخطوط والأسهم ومواقف ذوي الإعاقة ومصدات السيارات." },
  { title: "المساحة والجودة", text: "أجهزة رفع مساحي ومختبرات معتمدة لفحص التربة والمواد ونسب الدمك." },
];

const qualitySteps = [
  "معاينة ورفع مساحي للموقع وتحديد المناسيب والميول ونقاط التصريف قبل التسعير.",
  "اعتماد مصدر الخلطة الأسفلتية ونوعها من مصانع خلط مرخصة مع شهادة اختبار لكل دفعة.",
  "الإشراف الهندسي المباشر على الحفر والبيسكورس ورش المادة اللاصقة والفرش والدمك.",
  "إجراء اختبارات الكثافة والدمك المعملية وتوثيق نتائجها ضمن مستندات الاستلام.",
  "تسليم المشروع مع تقرير بنود التنفيذ وتوصيات الصيانة الوقائية الدورية.",
];

const accreditations = [
  {
    title: "بيانات رسمية واضحة",
    text: "شركة هدير الشرق للمقاولات العامة تصدر العقود والفواتير باسمها الرسمي، ويمكنك طلب بيانات السجل التجاري والضريبة قبل التعاقد.",
    icon: <HiOutlineShieldCheck className="w-6 h-6 text-road-500" aria-hidden="true" />,
  },
  {
    title: "معايير فنية معتمدة",
    text: "ننفذ وفق اشتراطات أمانة جدة ووزارة النقل والخدمات اللوجستية، ومواصفات SASO وAASHTO، والكود السعودي لأعمال الطرق والبنية التحتية.",
    icon: <HiOutlineAcademicCap className="w-6 h-6 text-road-500" aria-hidden="true" />,
  },
  {
    title: "فريق هندسي متكامل",
    text: "مهندسو موقع ومساحة، ومراقب جودة، وفرق تنفيذ ومشغلو معدات، تحت إدارة هندسية واحدة مسؤولة أمام العميل عن الجودة والجدول الزمني.",
    icon: <HiOutlineUsers className="w-6 h-6 text-road-500" aria-hidden="true" />,
  },
  {
    title: "جودة موثقة بالاختبار",
    text: "لا نعتمد على التقدير البصري وحده؛ بل على اختبارات بروكتور والكثافة الميدانية ومارشال للخلطة، مع مختبرات معتمدة في جدة.",
    icon: <HiOutlineCog6Tooth className="w-6 h-6 text-road-500" aria-hidden="true" />,
  },
];

const teamRoles = [
  {
    title: "الإدارة الهندسية",
    text: "تراجع التصاميم والكميات وتشرف على التنفيذ وتعتمد نتائج الفحص.",
  },
  {
    title: "فريق المساحة والمعاينة",
    text: "ينفذ الرفع المساحي وضبط المناسيب والميول وتحديد الكميات ويرافق خطوات التنفيذ حتى التسليم النهائي.",
  },
  {
    title: "مراقبة الجودة",
    text: "مسؤولة عن اختبارات التربة والمواد والكثافة والدمك وتوثيق النتائج في ملف كل مشروع.",
  },
  {
    title: "فرق التنفيذ والمعدات",
    text: "فرق الحفر والبيسكورس والرصف والدهانات ومشغلو المعدات الثقيلة، بإشراف مباشر من مهندس الموقع.",
  },
];

export default function AboutPage() {
  const jsonLd = jsonLdGraph([
    {
      "@type": "AboutPage",
      "@id": `${absoluteUrl("/about")}#webpage`,
      url: absoluteUrl("/about"),
      name: "من نحن — شركة هدير الشرق للمقاولات العامة",
      description:
        "تعرف على شركة هدير الشرق للمقاولات العامة بجدة: الخبرة والمعدات ومنهجية الجودة والفريق الهندسي.",
      inLanguage: "ar-SA",
      about: { "@id": `${SITE.url}/#organization` },
      mainEntity: { "@id": `${SITE.url}/#organization` },
      isPartOf: { "@id": `${SITE.url}/#website` },
    },
    organizationLd(),
    breadcrumbLd([
      { name: "الرئيسية", path: "/" },
      { name: "من نحن", path: "/about" },
    ]),
    faqLd(faqs, "/about"),
  ]);

  return (
    <div className="min-h-screen bg-asphalt-950 overflow-x-hidden relative text-white">
      <JsonLd data={jsonLd} />
      <Navbar />

      <main id="main" className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "الرئيسية", href: "/" }, { name: "من نحن" }]} />

          <header>
            <span className="inline-flex items-center gap-2 rounded-full border border-road-500/20 bg-road-500/10 px-3.5 py-1.5 text-xs font-semibold text-road-400 mb-4">
              <HiOutlineMapPin className="w-4 h-4" aria-hidden="true" />
              جدة — حي المروة
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6 text-balance">
              شركة هدير الشرق للمقاولات العامة: أكثر من 15 عاماً في بناء طرق جدة
            </h1>

            <AnswerBox>
              هدير الشرق للمقاولات العامة شركة سعودية متخصصة في سفلتة الطرق والبنية التحتية وصيانة الشوارع
              وسفلتة مواقف السيارات، مقرها جدة وتخدم جدة ومكة المكرمة والطائف. نفذت أكثر من 200 مشروع منذ
              تأسيسها، وتعتمد على فريق هندسي ومعدات حديثة واختبارات معملية لضبط جودة التنفيذ.
            </AnswerBox>

            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                  <div className="text-2xl md:text-3xl font-black gradient-text mb-1">{stat.value}</div>
                  <div className="text-xs md:text-sm text-asphalt-400 leading-snug">{stat.label}</div>
                </div>
              ))}
            </div>
          </header>

          <section className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-road-400 text-balance">كيف نعمل؟</h2>
              <p className="text-asphalt-300 leading-relaxed">
                تظهر جودة الطريق بعد سنوات في تفاصيل بسيطة: منسوب مضبوط، وحافة مستقيمة، ودمك كافٍ، وتصريف لا يترك
                برك مياه. لهذا يبدأ عملنا من المعاينة وطبقة الأساس، لا من طبقة الأسفلت الظاهرة وحدها.
              </p>
              <p className="text-asphalt-300 leading-relaxed">
                تتنوع أعمالنا بين مواقف السيارات الخاصة والتجارية، وشبكات البنية التحتية في مخطط سحاري، وطرق بطول
                12 كم في المنطقة الغربية، ومشاريع في الطائف وحائل وجدة التاريخية.
              </p>
              <p className="text-asphalt-300 leading-relaxed">
                قبل التنفيذ نوضح للعميل سبب اختيار السماكة والخلطة وطبقة الأساس، وما الذي يشمله عرض السعر وما لا
                يشمله، حتى يكون القرار مبنياً على مواصفات واضحة.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/5">
                <Image
                  src="/1.jpeg"
                  alt="فريق هدير الشرق أثناء تنفيذ أعمال سفلتة في جدة"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  loading="lazy"
                />
              </div>
              <div className="grid grid-rows-2 gap-3 md:gap-4">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/5">
                  <Image
                    src="/5.jpeg"
                    alt="طريق أسفلتي منفذ بجدة من مشاريع هدير الشرق"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                  />
                </div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/5">
                  <Image
                    src="/13.jpeg"
                    alt="خطوط عبور مشاة منفذة على طريق"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-road-400 mb-2 text-balance">ما المعدات التي نعمل بها؟</h2>
            <p className="text-asphalt-300 leading-relaxed mb-6">
              تختلف المعدات المستخدمة بحسب مساحة الموقع وسماكة الطبقة وإمكانية الوصول، وتُحدد بعد المعاينة.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {capabilities.map((item) => (
                <div key={item.title} className="glass-card rounded-2xl border border-white/5 p-5">
                  <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-asphalt-400 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-road-400 mb-2 text-balance">كيف نضمن الجودة في كل مشروع؟</h2>
            <p className="text-asphalt-300 leading-relaxed mb-6">
              منهجيتنا واحدة مهما اختلف حجم المشروع: نبدأ من المعاينة وننتهي بتقرير استلام موثق.
            </p>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
              {qualitySteps.map((step, index) => (
                <li key={step} className="glass-card flex gap-4 rounded-2xl border border-white/5 p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-road-500/15 text-sm font-extrabold text-road-400">
                    {index + 1}
                  </span>
                  <p className="text-sm md:text-base text-asphalt-300 leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-road-400 mb-6 text-balance">اعتماداتنا ومعاييرنا الفنية</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {accreditations.map((item) => (
                <div key={item.title} className="glass-card rounded-2xl border border-white/5 p-5 md:p-6">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-road-500/10">
                    {item.icon}
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm md:text-base text-asphalt-400 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          {legalRecords.length > 0 && (
            <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {legalRecords.map((record) => (
                <div key={record.label} className="glass-card rounded-2xl border border-white/5 p-5">
                  <dt className="text-xs text-asphalt-400 mb-1">{record.label}</dt>
                  <dd className="font-bold text-white" dir="ltr">{record.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {COMPANY.testimonials.length > 0 && (
            <section className="mt-14">
              <h2 className="text-2xl font-bold text-road-400 mb-6">ماذا قال عملاؤنا؟</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {COMPANY.testimonials.map((item) => (
                  <blockquote key={item.name} className="glass-card rounded-2xl border border-white/5 p-5 md:p-6">
                    <p className="text-asphalt-200 leading-relaxed mb-3">{item.text}</p>
                    <footer className="text-sm text-asphalt-400">
                      {item.name}
                      {item.role ? ` — ${item.role}` : ""}
                      {item.sourceUrl && (
                        <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="ms-2 text-road-400 underline">
                          المصدر
                        </a>
                      )}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </section>
          )}

          <section id="team" className="mt-14 scroll-mt-28">
            <h2 className="text-2xl font-bold text-road-400 mb-2 text-balance">فريق العمل: من ينفذ المشروع؟</h2>
            <p className="text-asphalt-300 leading-relaxed mb-6">
              المحتوى الفني على الموقع يُعدّه {SITE.author.name} ({SITE.author.title}) . أما التنفيذ فيقوده فريق الموقع التالي:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {teamRoles.map((role) => (
                <div key={role.title} className="glass-card rounded-2xl border border-white/5 p-5 md:p-6">
                  <h3 className="text-base md:text-lg font-bold text-white mb-2">{role.title}</h3>
                  <p className="text-sm md:text-base text-asphalt-400 leading-relaxed">{role.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-road-400 mb-4 text-balance">أين نعمل؟</h2>
            <div className="flex flex-wrap gap-3 mb-4">
              {citiesData.map((city) => (
                <Link
                  key={city.slug}
                  href={city.path}
                  className="rounded-xl border border-white/10 bg-asphalt-900 px-5 py-3 text-sm font-semibold text-asphalt-200 hover:text-road-400 hover:border-road-500/30 transition-all"
                >
                  سفلتة الطرق في {city.name}
                </Link>
              ))}
            </div>
            <p className="text-sm text-asphalt-400 leading-relaxed">
              المقر الرئيسي: {SITE.address.full}. ويمكن دراسة المشاريع خارج هذا النطاق حسب الحجم والجدول الزمني.
            </p>
          </section>

          <LinkPills
            title="تصفح خدماتنا ومشاريعنا"
            items={[
              ...servicesData.map((service) => ({
                label: service.name,
                href: service.path,
                description: service.answerFirst.split(". ").slice(0, 1).join(". "),
              })),
              {
                label: "أسعار سفلتة الطرق 2026",
                href: "/services/asphalt-paving/pricing",
                description: "جدول الأسعار الاسترشادي وحاسبة التكلفة",
              },
              {
                label: "دراسات حالة المشاريع",
                href: "/projects",
                description: "نتائج وأرقام من مشاريع منفذة",
              },
            ]}
          />

          <FaqSection items={faqs} title="أسئلة شائعة عن الشركة" />

          <CtaBand
            title="تريد التعامل مع فريق يشرح قبل أن يوعد؟"
            text="اطلب معاينة مجانية داخل جدة أو تواصل مباشرة مع فريق هدير الشرق لمناقشة مشروعك."
            whatsappMessage="مرحباً، تعرفت على شركة هدير الشرق وأرغب في مناقشة مشروع."
          />

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm">
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-road-400 hover:text-road-300 underline underline-offset-4"
            >
              <HiOutlineStar className="w-4 h-4" aria-hidden="true" />
              شاهد موقعنا وتقييمات العملاء على Google
            </a>
            <a
              href={telHref(SITE.phones[0].intl)}
              className="inline-flex items-center gap-2 text-asphalt-300 hover:text-road-400 transition-colors"
            >
              <HiOutlinePhone className="w-4 h-4" aria-hidden="true" />
              {SITE.phones[0].display}
            </a>
            <a
              href={whatsappHref("مرحباً، أرغب في التعرف على خدمات شركة هدير الشرق.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-asphalt-300 hover:text-green-400 transition-colors"
            >
              <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
              واتساب
            </a>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingButtons />
    </div>
  );
}
