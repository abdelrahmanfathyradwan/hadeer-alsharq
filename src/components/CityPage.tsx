import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection from "@/components/FaqSection";
import { AnswerBox, CtaBand, LinkPills } from "@/components/ContentBlocks";
import { citiesBySlug, type CityContent } from "@/lib/locations";
import { servicesBySlug } from "@/lib/services";
import { articlesBySlug } from "@/lib/articles";
import { serviceLd } from "@/lib/seo";
import { formatArabicDate } from "@/lib/site";
import { HiOutlineCheckCircle, HiOutlineMapPin } from "react-icons/hi2";

export default function CityPage({ city }: { city: CityContent }) {
  const crumbs = [
    { name: "الرئيسية", href: "/" },
    { name: `سفلتة الطرق في ${city.name}`, href: city.path },
  ];

  const jsonLd = serviceLd({
    serviceName: `سفلتة الطرق والبنية التحتية في ${city.name}`,
    description: city.metaDescription,
    path: city.path,
    crumbs: crumbs.map((crumb) => ({ name: crumb.name, path: crumb.href })),
    faqs: city.faqs,
    areaServed: [city.name],
  });

  const services = city.serviceSlugs.map((slug) => servicesBySlug[slug]).filter(Boolean);
  const articles = city.relatedArticles.map((slug) => articlesBySlug[slug]).filter(Boolean);
  const otherCity = citiesBySlug[city.otherCitySlug];

  return (
    <div className="min-h-screen bg-asphalt-950 overflow-x-hidden relative text-white">
      <JsonLd data={jsonLd} />
      <Navbar />

      <main id="main" className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />

          <header className="mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-road-500/20 bg-road-500/10 px-3.5 py-1.5 text-xs font-semibold text-road-400 mb-4">
              <HiOutlineMapPin className="w-4 h-4" aria-hidden="true" />
              نخدم {city.name} — {city.region}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6 text-balance">
              {city.headline}
            </h1>
            <AnswerBox>{city.answerFirst}</AnswerBox>
            <p className="mt-4 text-xs sm:text-sm text-asphalt-400">
              آخر تحديث: <time dateTime={city.updatedAt}>{formatArabicDate(city.updatedAt)}</time>
              <span aria-hidden="true"> • </span>
              مراجعة فنية: الإدارة الهندسية بشركة هدير الشرق
            </p>

            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {city.stats.map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4">
                  <div className="text-[11px] font-semibold text-asphalt-400 mb-1">{stat.label}</div>
                  <div className="text-sm md:text-base font-bold text-road-400">{stat.value}</div>
                </div>
              ))}
            </div>
          </header>

          <div className="space-y-4">
            {city.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-asphalt-300 leading-relaxed text-base md:text-lg">
                {paragraph}
              </p>
            ))}
          </div>

          <section className="mt-12">
            <h2 className="text-2xl font-bold text-road-400 mb-5 text-balance">
              ما الذي يجعل تنفيذ السفلتة في {city.name} مختلفاً؟
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {city.localPoints.map((point) => (
                <div key={point.title} className="glass-card rounded-2xl border border-white/5 p-5 md:p-6">
                  <h3 className="text-base md:text-lg font-bold text-white mb-2 flex items-start gap-2">
                    <HiOutlineCheckCircle className="mt-1 h-5 w-5 shrink-0 text-road-400" aria-hidden="true" />
                    <span>{point.title}</span>
                  </h3>
                  <p className="text-sm md:text-base text-asphalt-300 leading-relaxed">{point.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10 glass-card rounded-2xl border border-white/5 p-6">
            <h2 className="text-lg md:text-xl font-bold text-white mb-3">الأحياء والمناطق التي نخدمها في {city.name}</h2>
            <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
              {city.districts.map((district) => (
                <li
                  key={district}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs sm:text-sm text-asphalt-200"
                >
                  {district}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-asphalt-400">
              لا تجد منطقتك؟ تواصل معنا للتأكد من إمكانية خدمة موقعك في {city.name}.
            </p>
          </section>

          <LinkPills
            title={`خدماتنا في ${city.name}`}
            items={services.map((service) => ({
              label: `${service.name} — ${city.name}`,
              href: service.path,
              description: service.answerFirst.split(". ")[0] + ".",
            }))}
          />

          {otherCity && (
            <section className="mt-10">
              <h2 className="text-base font-bold text-white mb-3">مدن أخرى نخدمها</h2>
              <Link
                href={otherCity.path}
                className="inline-flex rounded-xl border border-white/10 bg-asphalt-900 px-5 py-3 text-sm font-semibold text-asphalt-200 hover:text-road-400 hover:border-road-500/30 transition-all"
              >
                سفلتة الطرق في {otherCity.name}
              </Link>
            </section>
          )}

          <LinkPills
            title="مقالات مفيدة قبل طلب السفلتة"
            items={articles.map((article) => ({
              label: article.headline,
              href: article.path,
              description: `${article.category} • ${article.readingTime}`,
            }))}
          />

          <FaqSection
            items={city.faqs}
            title={`أسئلة شائعة حول السفلتة في ${city.name}`}
          />

          <CtaBand
            title={`مشروع سفلتة في ${city.name}؟`}
            text="أرسل تفاصيل الموقع والمساحة وسنعاود التواصل معك لتحديد موعد المعاينة وتقديم عرض سعر مكتوب."
            whatsappMessage={`مرحباً، أرغب في عرض سعر لمشروع سفلتة في ${city.name}`}
          />
        </div>
      </main>

      <Footer />
      <FloatingButtons />
    </div>
  );
}
