import Link from "next/link";
import { latestArticles } from "@/lib/articles";
import { citiesData } from "@/lib/locations";
import {
  HiOutlineArrowLeft,
  HiOutlineBookOpen,
  HiOutlineCalculator,
  HiOutlineMapPin,
} from "react-icons/hi2";

export default function KnowledgeHub() {
  const articles = latestArticles(4);

  return (
    <section id="knowledge" dir="rtl" className="relative py-20 md:py-28 bg-asphalt-950">
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-road-500/10 border border-road-500/20 px-4 py-1.5 text-xs md:text-sm font-semibold text-road-400 mb-4">
            <HiOutlineBookOpen className="w-4 h-4" aria-hidden="true" />
            مركز المعرفة والأسعار
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-4 text-balance">
            أسعار 2026 <span className="gradient-text">وأدلة هندسية</span> تساعدك قبل التنفيذ
          </h2>
          <p className="text-sm md:text-base text-asphalt-400 leading-relaxed text-pretty">
            اطّلع على جدول الأسعار الاسترشادية وحاسبة التكلفة، واقرأ أدلتنا في السفلتة والصيانة، وتعرّف على
            خدماتنا في مكة المكرمة والطائف وحائل.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <Link
            href="/services/asphalt-paving/pricing"
            className="group relative overflow-hidden rounded-2xl border border-road-500/30 bg-gradient-to-br from-road-500/15 via-white/[0.03] to-transparent p-6 md:p-8 hover:border-road-500/50 transition-all hover:-translate-y-1"
          >
            <div className="w-14 h-14 rounded-xl bg-road-500/15 flex items-center justify-center mb-5 text-road-400">
              <HiOutlineCalculator className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-road-400 transition-colors">
              أسعار سفلتة الطرق في جدة 2026
            </h3>
            <p className="text-sm md:text-base text-asphalt-300 leading-relaxed mb-6">
              جدول أسعار حسب السماكة ونوع العمل، عوامل التسعير، وحاسبة تكلفة تقديرية لمشروعك في دقيقة.
            </p>
            <span className="inline-flex items-center gap-2 text-sm font-bold text-road-400">
              استعرض الأسعار
              <HiOutlineArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            </span>
          </Link>

          {citiesData.map((city) => (
            <Link
              key={city.slug}
              href={city.path}
              className="group glass-card rounded-2xl p-6 md:p-8 hover:border-road-500/30 hover:bg-white/[0.04] transition-all hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-road-500/10 flex items-center justify-center mb-5 text-road-500">
                <HiOutlineMapPin className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-road-400 transition-colors">
                سفلتة الطرق في {city.name}
              </h3>
              <p className="text-sm md:text-base text-asphalt-400 leading-relaxed mb-6">
                {city.answerFirst.split(". ").slice(0, 1).join(". ")}.
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-bold text-road-400">
                تفاصيل الخدمة في {city.name}
                <HiOutlineArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={article.path}
              className="group glass-card flex items-start justify-between gap-4 rounded-2xl p-5 md:p-6 hover:border-road-500/30 hover:bg-white/[0.04] transition-all"
            >
              <span>
                <span className="block text-xs font-semibold text-road-400 mb-1.5">
                  {article.category} • {article.readingTime}
                </span>
                <span className="block text-base md:text-lg font-bold text-white leading-snug mb-1.5 group-hover:text-road-400 transition-colors">
                  {article.headline}
                </span>
                <span className="block text-sm text-asphalt-400 leading-relaxed">{article.excerpt}</span>
              </span>
              <HiOutlineArrowLeft
                className="mt-1 w-5 h-5 shrink-0 text-road-400 transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
