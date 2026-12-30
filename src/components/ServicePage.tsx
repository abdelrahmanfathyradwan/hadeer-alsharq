import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection from "@/components/FaqSection";
import {
  AnswerBox,
  CtaBand,
  DataTable,
  LinkPills,
  RelatedCities,
} from "@/components/ContentBlocks";
import { getServiceSteps, servicesBySlug, type ServiceContent } from "@/lib/services";
import { getProject } from "@/lib/projects";
import { citiesBySlug } from "@/lib/locations";
import { articlesBySlug } from "@/lib/articles";
import { serviceLd } from "@/lib/seo";
import { formatArabicDate } from "@/lib/site";
import { HiOutlineCheckCircle, HiOutlineMapPin } from "react-icons/hi2";

export default function ServicePage({ service }: { service: ServiceContent }) {
  const crumbs = [
    { name: "الرئيسية", href: "/" },
    { name: "خدماتنا", href: "/services" },
    { name: service.name, href: service.path },
  ];

  const jsonLd = serviceLd({
    serviceName: service.name,
    description: service.metaDescription,
    path: service.path,
    crumbs: crumbs.map((crumb) => ({ name: crumb.name, path: crumb.href })),
    faqs: service.faqs,
    steps: getServiceSteps(service),
    images: service.gallery.map((image) => image.src),
  });

  const exampleProject = getProject(service.exampleProject);
  const relatedServices = service.relatedServices
    .map((slug) => servicesBySlug[slug])
    .filter(Boolean);
  const relatedArticles = service.relatedArticles
    .map((slug) => articlesBySlug[slug])
    .filter(Boolean);
  const relatedCities = service.relatedCities.filter((slug) => citiesBySlug[slug]);

  return (
    <div className="min-h-screen bg-asphalt-950 overflow-x-hidden relative text-white">
      <JsonLd data={jsonLd} />
      <Navbar />

      <main id="main" className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />

          <header>
            <span className="inline-flex items-center gap-2 rounded-full border border-road-500/20 bg-road-500/10 px-3.5 py-1.5 text-xs font-semibold text-road-400 mb-4">
              <HiOutlineMapPin className="w-4 h-4" aria-hidden="true" />
              {service.name} — جدة ومكة المكرمة والطائف
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6 text-balance">
              {service.headline}
            </h1>

            <AnswerBox>{service.answerFirst}</AnswerBox>

            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-asphalt-400">
              <span>
                آخر تحديث:{" "}
                <time dateTime={service.updatedAt}>{formatArabicDate(service.updatedAt)}</time>
              </span>
              <span aria-hidden="true">•</span>
              <span>مراجعة فنية: الإدارة الهندسية بشركة هدير الشرق</span>
            </p>

            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {service.quickFacts.map((fact) => (
                <div key={fact.label} className="glass-card rounded-xl p-4">
                  <div className="text-[11px] font-semibold text-asphalt-400 mb-1">{fact.label}</div>
                  <div className="text-sm md:text-base font-bold text-road-400">{fact.value}</div>
                </div>
              ))}
            </div>
          </header>

          <section aria-label="صور من مواقع العمل" className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {service.gallery.map((image) => (
              <figure key={image.src}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/5">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-1.5 text-[11px] sm:text-xs text-asphalt-400 leading-snug">
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </section>

          <article className="mt-12">
            {service.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28 mb-12 last:mb-0">
                <h2 className="text-2xl font-bold text-road-400 mb-2 text-balance">{section.heading}</h2>
                <AnswerBox>{section.answer}</AnswerBox>

                {section.steps && (
                  <ol className="mt-6 space-y-4 list-none p-0">
                    {section.steps.map((step, index) => (
                      <li key={step.name} className="glass-card flex gap-4 rounded-2xl p-4 md:p-5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-road-500/15 text-sm font-extrabold text-road-400">
                          {index + 1}
                        </span>
                        <div>
                          <h3 className="text-base font-bold text-white mb-1">{step.name}</h3>
                          <p className="text-sm md:text-base text-asphalt-300 leading-relaxed">{step.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}

                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-asphalt-300 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="mt-5 space-y-3 list-none p-0">
                    {section.bullets.map((bullet) => (
                      <li key={bullet.text} className="flex gap-3 text-asphalt-300 leading-relaxed">
                        <HiOutlineCheckCircle
                          className="mt-0.5 h-5 w-5 shrink-0 text-road-400"
                          aria-hidden="true"
                        />
                        <span>
                          {bullet.title && <strong className="text-white">{bullet.title}: </strong>}
                          {bullet.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <DataTable caption={section.table.caption} head={section.table.head} rows={section.table.rows} />
                )}
              </section>
            ))}
          </article>

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-road-400 mb-2 text-balance">{service.specs.title}</h2>
            <DataTable head={["البند", "المواصفة المعتمدة"]} rows={service.specs.rows.map((row) => [row.item, row.spec])} />
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-road-400 mb-5 text-balance">المعدات المستخدمة في التنفيذ</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.equipment.map((item) => (
                <div key={item.title} className="glass-card rounded-2xl p-5">
                  <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-asphalt-400 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-road-400 mb-5 text-balance">مثال من مشاريعنا المنفذة</h2>
            <div className="glass-card overflow-hidden rounded-2xl border border-white/10">
              <div className="grid grid-cols-1 md:grid-cols-5">
                <div className="relative min-h-48 md:col-span-2">
                  <Image
                    src={exampleProject.images[0].src}
                    alt={exampleProject.images[0].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="md:col-span-3 p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {exampleProject.stats.slice(0, 3).map((stat) => (
                      <span
                        key={stat.label}
                        className="rounded-full bg-road-500/10 px-3 py-1 text-xs font-semibold text-road-400"
                      >
                        {stat.value}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{exampleProject.headline}</h3>
                  <p className="text-sm text-asphalt-300 leading-relaxed mb-4">{exampleProject.results}</p>
                  <Link
                    href={exampleProject.path}
                    className="inline-flex items-center gap-2 text-sm font-bold text-road-400 hover:text-road-300 transition-colors"
                  >
                    اقرأ دراسة الحالة كاملة ←
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-10 glass-card flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-road-500/20 p-6">
            <div>
              <h2 className="text-lg font-bold text-white mb-1">تريد معرفة التكلفة التقديرية لمشروعك؟</h2>
              <p className="text-sm text-asphalt-300">
                اطلع على جدول أسعار 2026 الاسترشادي واستخدم حاسبة التكلفة، ثم اطلب معاينة مجانية داخل جدة.
              </p>
            </div>
            <Link
              href="/services/asphalt-paving/pricing"
              className="shrink-0 rounded-xl bg-gradient-to-r from-road-500 to-road-600 px-5 py-3 text-sm font-bold text-asphalt-950 hover:from-road-400 hover:to-road-500 transition-all"
            >
              جدول الأسعار والحاسبة
            </Link>
          </div>

          <RelatedCities slugs={relatedCities} />

          <LinkPills
            title="خدمات مرتبطة"
            items={relatedServices.map((related) => ({
              label: related.name,
              href: related.path,
              description: related.answerFirst.split(". ")[0] + ".",
            }))}
          />

          <LinkPills
            title="مقالات ذات صلة"
            items={relatedArticles.map((article) => ({
              label: article.headline,
              href: article.path,
              description: `${article.category} • ${article.readingTime}`,
            }))}
          />

          <FaqSection
            items={service.faqs}
            title={`الأسئلة الشائعة حول ${service.name}`}
            intro="أسئلة يجيب عنها فريقنا الهندسي بناءً على استفسارات العملاء المتكررة."
          />

          <CtaBand
            title={`هل مشروعك في ${service.name}؟`}
            text="فريق هدير الشرق جاهز لمعاينة الموقع داخل جدة وتقديم عرض سعر مكتوب ببنود واضحة، مع الالتزام بالمواصفات والجدول الزمني."
            whatsappMessage={`مرحباً، أرغب في طلب عرض سعر لخدمة: ${service.name}`}
          />
        </div>
      </main>

      <Footer />
      <FloatingButtons />
    </div>
  );
}
