import Image from "next/image";
import Link from "next/link";
import { translations, type Locale } from "@/lib/translations";
import SectionHeader from "@/components/SectionHeader";
import { HiOutlinePhoto, HiOutlineUsers } from "react-icons/hi2";

export default function Projects({ locale = "ar", as = "h2" }: { locale?: Locale; as?: "h1" | "h2" }) {
  const t = translations[locale];
  const dir = t.dir;

  return (
    <section
      id="projects"
      dir={dir}
      className="relative py-20 md:py-28 bg-asphalt-900"
    >
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="transition-all duration-700 opacity-100 translate-y-0">
          <SectionHeader
            badge={t.projects.badge}
            title={t.projects.title}
            titleHighlight={t.projects.titleHighlight}
            subtitle={t.projects.subtitle}
            as={as}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {t.projects.items.map((project, i) => (
            <div
              key={i}
              className="group glass-card rounded-2xl overflow-hidden hover:border-road-500/30 transition-all duration-500 hover:-translate-y-1 opacity-100 translate-y-0"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                {project.images.length > 0 ? (
                  <Image
                    src={`/${project.images[0]}.jpeg`}
                    alt={`${project.title} - مشروع سفلتة طرق في السعودية`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading="lazy"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-asphalt-800 to-asphalt-950">
                    <Image src="/images/emblem-light.png" alt="" width={150} height={72} className="h-auto w-36 opacity-30" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-asphalt-950/90 via-asphalt-950/20 to-transparent" />

                {i === 2 && (
                  <span className="absolute top-3 right-3 px-3 py-1 bg-road-500/90 text-asphalt-950 text-xs font-bold rounded-full">
                    {t.projects.ongoing}
                  </span>
                )}

                {project.images.length > 0 && (
                <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 bg-asphalt-950/60 backdrop-blur-sm rounded-full text-xs text-white/80">
                  <HiOutlinePhoto className="w-3.5 h-3.5" />
                  {project.images.length}
                </div>
                )}

                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                  <h3 className="text-base md:text-lg font-bold text-white mb-1 group-hover:text-road-400 transition-colors">
                    {project.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs text-road-400/80 font-medium">
                    <HiOutlineUsers className="w-3.5 h-3.5" />
                    {project.partner}
                  </span>
                </div>
              </div>

              <div className="p-4 md:p-5 pt-2 md:pt-3">
                <p className="text-sm text-asphalt-400 leading-relaxed mb-4">
                  {project.description}
                </p>
                
                {(() => {
                  const projectRoutes = [
                    "/projects/historic-jeddah",
                    "/projects/western-province",
                    "/projects/hail-road",
                    "/projects/taif-asphalt",
                    "/projects/sahari-infrastructure",
                    "/projects/paving-various"
                  ];
                  return (
                    <div className="flex justify-start">
                      <Link
                        href={projectRoutes[i]}
                        className="text-xs font-extrabold text-road-400 hover:text-road-300 transition-colors flex items-center gap-1 bg-road-500/5 hover:bg-road-500/10 px-3 py-1.5 rounded-lg border border-road-500/10"
                      >
                        {t.lang === "ar" ? "تفاصيل دراسة الحالة ←" : "View Case Study →"}
                      </Link>
                    </div>
                  );
                })()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
