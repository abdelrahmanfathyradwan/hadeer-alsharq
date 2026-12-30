import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection from "@/components/FaqSection";
import { AnswerBox, CtaBand, DataTable, LinkPills } from "@/components/ContentBlocks";
import { articlesBySlug, countArticleWords, type Article, type ArticleBlock } from "@/lib/articles";
import { servicesBySlug } from "@/lib/services";
import { articleLd, faqLd } from "@/lib/seo";
import { SITE, formatArabicDate } from "@/lib/site";
import {
  HiOutlineBuildingOffice2,
  HiOutlineCalendarDays,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineListBullet,
} from "react-icons/hi2";

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "p":
      return <p className="text-asphalt-300 leading-relaxed text-base sm:text-[17px]">{block.text}</p>;
    case "h3":
      return <h3 className="text-xl font-bold text-white pt-2">{block.text}</h3>;
    case "list": {
      const ListTag = block.ordered ? "ol" : "ul";
      return (
        <ListTag className={`${block.ordered ? "list-decimal" : "list-none"} space-y-3 pr-0 pl-0 ps-6 text-asphalt-300 leading-relaxed`}>
          {block.items.map((item) => (
            <li key={item} className={block.ordered ? "" : "relative"}>
              {!block.ordered && (
                <HiOutlineCheckCircle
                  className="inline -ms-6 me-2 mb-0.5 h-4 w-4 text-road-400"
                  aria-hidden="true"
                />
              )}
              {item}
            </li>
          ))}
        </ListTag>
      );
    }
    case "table":
      return <DataTable caption={block.caption} head={block.head} rows={block.rows} />;
    case "callout":
      return (
        <aside className="glass-card rounded-2xl border border-road-500/20 bg-road-500/[0.06] p-5 md:p-6">
          <h3 className="text-base md:text-lg font-bold text-road-400 mb-2">{block.title}</h3>
          <p className="text-sm md:text-base text-asphalt-200 leading-relaxed">{block.text}</p>
        </aside>
      );
    case "links":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
          {block.items.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className="glass-card group rounded-xl border border-white/5 p-4 md:p-5 hover:border-road-500/30 hover:bg-white/[0.04] transition-all"
            >
              <span className="block text-sm md:text-base font-bold text-white group-hover:text-road-400 transition-colors">
                {item.label}
              </span>
              {item.description && (
                <span className="mt-1 block text-xs md:text-sm text-asphalt-400 leading-relaxed">
                  {item.description}
                </span>
              )}
            </Link>
          ))}
        </div>
      );
  }
}

export default function ArticlePage({ article }: { article: Article }) {
  const crumbs = [
    { name: "الرئيسية", href: "/" },
    { name: "المدونة الهندسية", href: "/blog" },
    { name: article.headline, href: article.path },
  ];

  const articleSchema = articleLd({
    headline: article.headline,
    description: article.metaDescription,
    path: article.path,
    image: article.image,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
    section: article.category,
    keywords: article.keywords,
    wordCount: countArticleWords(article),
  });

  const faqSchema = article.faqs?.length
    ? { "@context": "https://schema.org", ...faqLd(article.faqs, article.path) }
    : null;

  const relatedServices = article.relatedServiceSlugs
    .map((slug) => servicesBySlug[slug])
    .filter(Boolean);
  const relatedArticles = article.relatedArticleSlugs
    .map((slug) => articlesBySlug[slug])
    .filter(Boolean);

  return (
    <div dir="rtl" className="min-h-screen bg-asphalt-950 overflow-x-hidden relative text-white">
      <JsonLd data={articleSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      <Navbar />

      <main id="main" className="pt-24 pb-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={crumbs} />

        <header className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-road-500/10 border border-road-500/20 px-3.5 py-1.5 text-road-400 text-xs font-semibold mb-4">
            <span>{article.category}</span>
            <span aria-hidden="true">•</span>
            <span>مقال هندسي متخصص</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5 leading-tight text-balance">
            {article.headline}
          </h1>

          <p className="text-base sm:text-lg text-asphalt-300 leading-relaxed mb-6 text-pretty">
            {article.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-asphalt-400 mb-8 pb-6 border-b border-white/5">
            <span className="inline-flex items-center gap-1.5">
              <HiOutlineBuildingOffice2 className="w-4 h-4 text-road-400" aria-hidden="true" />
              <span>إعداد: {SITE.author.name}</span>
            </span>
            <span aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1.5">
              <HiOutlineCalendarDays className="w-4 h-4 text-road-400" aria-hidden="true" />
              <span>
                نُشر في <time dateTime={article.publishedAt}>{formatArabicDate(article.publishedAt)}</time>
              </span>
            </span>
            <span aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1.5">
              <HiOutlineClock className="w-4 h-4 text-road-400" aria-hidden="true" />
              <span>آخر تحديث: <time dateTime={article.updatedAt}>{formatArabicDate(article.updatedAt)}</time></span>
            </span>
            <span aria-hidden="true">|</span>
            <span>وقت القراءة: {article.readingTime}</span>
          </div>

          <p className="text-xs text-asphalt-400 mb-6">
            مراجعة فنية: الإدارة الهندسية بشركة هدير الشرق للمقاولات العامة
          </p>

          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <Image
              src={article.image}
              alt={article.headline}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-asphalt-950/70 via-transparent to-transparent" />
          </div>
        </header>

        <aside
          aria-label="جدول محتويات المقال"
          className="glass-card rounded-2xl p-6 mb-12 border border-white/10 bg-white/[0.02]"
        >
          <h2 className="inline-flex items-center gap-2 text-lg font-bold text-road-400 mb-4">
            <HiOutlineListBullet className="w-5 h-5" aria-hidden="true" />
            <span>محتويات المقال</span>
          </h2>
          <nav aria-label="أقسام المقال">
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-sm text-asphalt-300 list-decimal list-inside m-0 p-0">
              {article.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="hover:text-road-400 transition-colors underline-offset-4 hover:underline"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="space-y-10 text-asphalt-200 leading-relaxed">
          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-white text-balance">{section.heading}</h2>
              <AnswerBox>{section.answer}</AnswerBox>
              {section.blocks?.map((block, index) => (
                <Block key={`${section.id}-${index}`} block={block} />
              ))}
            </section>
          ))}
        </article>

        {article.faqs && article.faqs.length > 0 && (
          <FaqSection items={article.faqs} title="أسئلة شائعة حول الموضوع" />
        )}

        <LinkPills
          title="خدمات مرتبطة بالمقال"
          items={relatedServices.map((service) => ({
            label: service.name,
            href: service.path,
            description: service.metaDescription,
          }))}
        />

        <LinkPills
          title="اقرأ أيضاً"
          items={relatedArticles.map((related) => ({
            label: related.headline,
            href: related.path,
            description: `${related.category} • ${related.readingTime}`,
          }))}
        />

        <CtaBand
          title="هل تحتاج استشارة لمشروع سفلتة أو صيانة؟"
          text="تواصل مع فريق هدير الشرق لمعاينة مجانية داخل جدة وعرض سعر مكتوب ببنود واضحة."
          whatsappMessage={`مرحباً، قرأت مقال: ${article.headline} وأرغب في استشارة لمشروعي`}
        />
      </main>

      <Footer locale="ar" />
      <FloatingButtons locale="ar" />
    </div>
  );
}
