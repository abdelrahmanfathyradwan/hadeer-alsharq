import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CtaBand, LinkPills } from "@/components/ContentBlocks";
import { articlePillars, articlesData } from "@/lib/articles";
import { createPageMetadata, jsonLdGraph, breadcrumbLd } from "@/lib/seo";
import { SITE, absoluteUrl, formatArabicDate } from "@/lib/site";
import {
  HiOutlineBookOpen,
  HiOutlineCalendarDays,
  HiOutlineClock,
  HiArrowLeft,
} from "react-icons/hi2";

export const metadata: Metadata = createPageMetadata({
  title: "المدونة الهندسية | أدلة السفلتة والطرق والصيانة — هدير الشرق",
  description:
    "مقالات وأدلة هندسية من شركة هدير الشرق: أسعار سفلتة الطرق في جدة 2026، دليل طبقات الأسفلت والمواصفات، الفرق بين الأسفلت الساخن والبارد، وصيانة الطرق والاستشارات الهندسية.",
  path: "/blog",
  ogEyebrow: "المدونة الهندسية — هدير الشرق",
  ogTitle: "أدلة السفلتة والطرق والصيانة",
  keywords: ["المدونة الهندسية", "مقالات سفلتة", "دليل الطرق", "أسعار الأسفلت جدة"],
});

export default function BlogIndexPage() {
  const articles = [...articlesData].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));

  const jsonLd = jsonLdGraph([
    {
      "@type": "Blog",
      "@id": `${absoluteUrl("/blog")}#blog`,
      name: "المدونة الهندسية — شركة هدير الشرق للمقاولات العامة",
      description:
        "أدلة ومقالات عن سفلتة الطرق والبنية التحتية والصيانة والاستشارات الهندسية في جدة والسعودية.",
      url: absoluteUrl("/blog"),
      inLanguage: "ar-SA",
      publisher: { "@id": `${SITE.url}/#organization` },
      blogPost: articles.map((article) => ({
        "@type": "BlogPosting",
        headline: article.headline,
        description: article.metaDescription,
        url: absoluteUrl(article.path),
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        articleSection: article.category,
        author: { "@type": "Person", name: SITE.author.name },
      })),
    },
    breadcrumbLd([
      { name: "الرئيسية", path: "/" },
      { name: "المدونة الهندسية", path: "/blog" },
    ]),
  ]);

  return (
    <div dir="rtl" className="min-h-screen bg-asphalt-950 overflow-x-hidden relative text-white">
      <JsonLd data={jsonLd} />
      <Navbar />

      <main id="main" className="pt-28 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "الرئيسية", href: "/" }, { name: "المدونة الهندسية" }]} />

        <div className="mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-road-500/10 border border-road-500/20 text-road-400 text-xs font-semibold mb-4">
            <HiOutlineBookOpen className="w-4 h-4" aria-hidden="true" />
            <span>المعرفة الهندسية</span>
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 text-balance">
            المدونة الهندسية
          </h1>
          <p className="text-asphalt-300 text-base sm:text-lg max-w-3xl leading-relaxed text-pretty">
            أدلة عملية وأرقام استرشادية حول سفلتة الطرق، وأعمال البنية التحتية، وصيانة الشوارع، وأسعار التنفيذ في
            جدة والمملكة. إعداد {SITE.author.name}.
          </p>
        </div>

        <nav aria-label="محاور المدونة" className="mb-12 flex flex-wrap gap-3">
          {articlePillars.map((pillar) => (
            <a
              key={pillar.id}
              href={`#${pillar.id}`}
              className="rounded-xl border border-white/10 bg-asphalt-900 px-4 py-2.5 text-sm font-bold text-asphalt-200 hover:border-road-500/30 hover:text-road-400 transition-colors"
            >
              {pillar.title}
            </a>
          ))}
        </nav>

        {articlePillars.map((pillar) => (
        <section key={pillar.id} id={pillar.id} aria-labelledby={`${pillar.id}-title`} className="mb-14 scroll-mt-28">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id={`${pillar.id}-title`} className="text-2xl font-bold text-white mb-1">{pillar.title}</h2>
              <p className="text-sm text-asphalt-400">{pillar.description}</p>
            </div>
            <Link href={pillar.href} className="text-sm font-bold text-road-400 hover:text-road-300 underline underline-offset-4">
              {pillar.linkLabel}
            </Link>
          </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.filter((article) => article.pillar === pillar.id).map((article) => (
            <article
              key={article.slug}
              className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-road-500/30 transition-all flex flex-col"
            >
              <Link href={article.path} className="relative aspect-[16/10] block overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.headline}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </Link>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-xs text-asphalt-400 mb-3 gap-2">
                  <span className="text-road-400 font-semibold">{article.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <HiOutlineCalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                    <time dateTime={article.updatedAt}>{formatArabicDate(article.updatedAt)}</time>
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-3 leading-snug text-balance">
                  <Link href={article.path} className="hover:text-road-400 transition-colors">
                    {article.headline}
                  </Link>
                </h3>
                <p className="text-sm text-asphalt-300 leading-relaxed mb-5 flex-1">{article.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs text-asphalt-400">
                    <HiOutlineClock className="w-3.5 h-3.5" aria-hidden="true" />
                    {article.readingTime}
                  </span>
                  <Link
                    href={article.path}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-road-400 hover:text-road-300 transition-colors"
                  >
                    <span>اقرأ المقال كاملاً</span>
                    <HiArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        </section>
        ))}

        <LinkPills
          title="روابط سريعة"
          items={[
            {
              label: "أسعار سفلتة الطرق في جدة 2026",
              href: "/services/asphalt-paving/pricing",
              description: "جدول الأسعار الاسترشادي وحاسبة التكلفة",
            },
            {
              label: "سفلتة الطرق بجدة",
              href: "/services/asphalt-paving",
              description: "المواصفات وخطوات التنفيذ والأسئلة الشائعة",
            },
            {
              label: "مشاريعنا المنفذة",
              href: "/projects",
              description: "دراسات حالة بأرقام ونتائج",
            },
            {
              label: "سفلتة الطرق في مكة المكرمة",
              href: "/locations/makkah",
              description: "مواقع خدمتنا في المنطقة الغربية",
            },
          ]}
        />

        <CtaBand
          title="لديك سؤال هندسي عن مشروعك؟"
          text="تواصل مع فريق هدير الشرق للحصول على معاينة مجانية داخل جدة وعرض سعر مفصل."
          whatsappMessage="مرحباً، لدي استفسار هندسي بعد قراءة مقالات المدونة."
        />
      </main>

      <Footer locale="ar" />
      <FloatingButtons locale="ar" />
    </div>
  );
}
