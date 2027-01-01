import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CtaBand, LinkPills } from "@/components/ContentBlocks";
import { projectCard, projectsData, type ProjectCase } from "@/lib/projects";
import { servicesBySlug } from "@/lib/services";
import { projectLd } from "@/lib/seo";
import { formatArabicDate } from "@/lib/site";
import { HiOutlineCheckCircle } from "react-icons/hi2";

export default function ProjectCaseStudy({ project }: { project: ProjectCase }) {
  const crumbs = [
    { name: "الرئيسية", href: "/" },
    { name: "مشاريعنا", href: "/projects" },
    { name: project.title, href: project.path },
  ];

  const jsonLd = projectLd({
    name: project.title,
    description: project.metaDescription,
    path: project.path,
    images: project.images.map((image) => image.src),
    locationName: project.location,
    serviceName: project.serviceName,
    servicePath: `/services/${project.serviceSlug}`,
    properties: projectCard(project).map((stat) => ({ name: stat.label, value: stat.value })),
  });

  const relatedService = servicesBySlug[project.serviceSlug];
  const relatedProjects = projectsData
    .filter((item) => item.slug !== project.slug)
    .sort((a, b) => {
      const aMatch = a.serviceSlug === project.serviceSlug ? 0 : 1;
      const bMatch = b.serviceSlug === project.serviceSlug ? 0 : 1;
      return aMatch - bMatch;
    })
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-asphalt-950 text-white overflow-x-hidden relative">
      <JsonLd data={jsonLd} />
      <Navbar />

      <main id="main" className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />

          <header className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-road-500/20 bg-road-500/10 px-3.5 py-1.5 text-xs font-semibold text-road-400 mb-4">
              دراسة حالة — {project.serviceName}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4 text-balance">
              {project.headline}
            </h1>
            <p className="text-base md:text-lg text-asphalt-200 leading-relaxed max-w-3xl text-pretty">
              {project.results}
            </p>
            <p className="mt-4 text-xs sm:text-sm text-asphalt-400">
              آخر تحديث: <time dateTime={project.updatedAt}>{formatArabicDate(project.updatedAt)}</time>
              <span aria-hidden="true"> • </span>
              الموقع: {project.location}
            </p>
          </header>

          {project.images.length > 0 && (
          <section aria-label="معرض صور المشروع" className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {project.images.map((image, index) => (
              <figure
                key={image.src}
                className={index === 0 ? "sm:col-span-2 relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10" : "relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10"}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={index === 0}
                  className="object-cover"
                  sizes={index === 0 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                />
              </figure>
            ))}
          </section>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <aside className="md:col-span-1">
              <div className="glass-card rounded-2xl border border-white/5 p-6 md:sticky md:top-24">
                <h2 className="text-xl font-bold text-road-400 mb-5 pb-3 border-b border-white/5">
                  بطاقة المشروع
                </h2>
                <dl className="space-y-4 text-sm m-0">
                  {projectCard(project).map((stat) => (
                    <div key={stat.label}>
                      <dt className="text-asphalt-400 font-semibold mb-0.5">{stat.label}</dt>
                      <dd className="text-asphalt-100 m-0 leading-relaxed">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
                {relatedService && (
                  <Link
                    href={relatedService.path}
                    className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-road-500/10 border border-road-500/20 px-4 py-3 text-sm font-bold text-road-400 hover:bg-road-500/20 transition-colors"
                  >
                    تعرف على خدمة {relatedService.name}
                  </Link>
                )}
              </div>
            </aside>

            <div className="md:col-span-2 space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-white mb-4 text-balance">وصف المشروع والعمل المنفّذ</h2>
                <div className="space-y-4">
                  {project.description.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)} className="text-asphalt-300 leading-relaxed text-base md:text-lg">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>

              <section className="glass-card rounded-2xl border border-white/5 p-6">
                <h2 className="text-xl font-bold text-road-400 mb-4">نطاق الأعمال</h2>
                <ul className="space-y-3 list-none p-0 m-0">
                  {project.scope.map((item) => (
                    <li key={item} className="flex gap-3 text-asphalt-300 leading-relaxed text-sm md:text-base">
                      <HiOutlineCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-road-400" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="grid grid-cols-1 gap-4">
                <div className="glass-card rounded-2xl border border-white/5 p-6">
                  <h2 className="text-lg font-bold text-road-400 mb-2">المواد والمواصفات</h2>
                  <p className="text-sm md:text-base text-asphalt-300 leading-relaxed">{project.materials}</p>
                </div>
                <div className="glass-card rounded-2xl border border-road-500/20 bg-road-500/[0.05] p-6">
                  <h2 className="text-lg font-bold text-road-400 mb-2">النتائج المحققة</h2>
                  <p className="text-sm md:text-base text-asphalt-200 leading-relaxed">{project.results}</p>
                </div>
              </section>

              <section className="glass-card rounded-2xl border border-white/5 p-6">
                <h2 className="text-xl font-bold text-road-400 mb-3">هل لديك مشروع مشابه؟</h2>
                <p className="text-sm md:text-base text-asphalt-300 leading-relaxed mb-5">
                  فريق هدير الشرق جاهز لمعاينة موقعك وتقديم عرض سعر مكتوب ببنود واضحة، مع الالتزام بالمواصفات
                  والجدول الزمني.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-road-500 to-road-600 px-5 py-3 text-sm font-bold text-asphalt-950 hover:from-road-400 hover:to-road-500 transition-all"
                  >
                    اطلب معاينة مجانية
                  </Link>
                  <Link
                    href="/projects"
                    className="inline-flex items-center justify-center rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-asphalt-200 hover:text-road-400 hover:border-road-500/30 transition-all"
                  >
                    المزيد من المشاريع
                  </Link>
                </div>
              </section>
            </div>
          </div>

          <LinkPills
            title="مشاريع أخرى"
            items={relatedProjects.map((item) => ({
              label: item.title,
              href: item.path,
              description: item.stats[0]?.value ? `${item.stats[0].value} • ${item.serviceName}` : item.serviceName,
            }))}
          />

          <CtaBand
            title="احصل على عرض سعر لمشروعك"
            text="معاينة مجانية داخل جدة، ورفع مساحي، وعرض سعر مفصل يوضح السماكات والكميات والمدة الزمنية."
            whatsappMessage={`مرحباً، شاهدت مشروع ${project.title} وأرغب في استفسار عن مشروع مشابه`}
          />
        </div>
      </main>

      <Footer />
      <FloatingButtons />
    </div>
  );
}
