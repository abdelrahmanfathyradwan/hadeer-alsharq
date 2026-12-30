import Link from "next/link";
import { translations, type Locale } from "@/lib/translations";
import SectionHeader from "@/components/SectionHeader";
import { servicesData } from "@/lib/services";
import {
  HiOutlineArrowLeft,
  HiOutlineBuildingOffice2,
  HiOutlineMap,
  HiOutlineWrenchScrewdriver,
} from "react-icons/hi2";
import { FaRoad } from "react-icons/fa";

const SUMMARIES: Record<string, string> = {
  "asphalt-paving":
    "رصف وسفلتة الطرق والمخططات السكنية والمواقف بخلطات معتمدة وخطوات تنفيذ موثقة من الحفر إلى الدمك.",
  "infrastructure-works":
    "حفر وردم وتمديد شبكات المياه والصرف الصحي والكهرباء وتصريف السيول مع اختبارات ضغط ودمك معملية.",
  "parking-paving":
    "سفلتة وتخطيط مواقف السيارات للمجمعات التجارية والقصور والمصانع والمستشفيات بدهانات حرارية عاكسة.",
  "road-maintenance":
    "معالجة التشققات والحفر وهبوط المناهل وكشط الطبقة التالفة وإعادة الرصف ببرامج صيانة وقائية وتصحيحية.",
};

function ServiceIcon({ slug }: { slug: string }) {
  const iconClass = "w-8 h-8 md:w-10 md:h-10 text-road-500";
  switch (slug) {
    case "asphalt-paving":
      return <FaRoad className={iconClass} aria-hidden="true" />;
    case "infrastructure-works":
      return <HiOutlineBuildingOffice2 className={iconClass} aria-hidden="true" />;
    case "parking-paving":
      return <HiOutlineMap className={iconClass} aria-hidden="true" />;
    case "road-maintenance":
      return <HiOutlineWrenchScrewdriver className={iconClass} aria-hidden="true" />;
    default:
      return null;
  }
}

export default function Services({ locale = "ar", as = "h2" }: { locale?: Locale; as?: "h1" | "h2" }) {
  const t = translations[locale];
  const dir = t.dir;

  return (
    <section
      id="services"
      dir={dir}
      className="relative py-20 md:py-28 bg-asphalt-950"
    >
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="transition-all duration-700 opacity-100 translate-y-0">
          <SectionHeader
            badge={t.services.badge}
            title={t.services.title}
            titleHighlight={t.services.titleHighlight}
            subtitle={t.services.subtitle}
            as={as}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {servicesData.map((service) => (
            <Link
              key={service.slug}
              href={service.path}
              className="group glass-card flex flex-col rounded-2xl p-6 md:p-8 hover:border-road-500/30 hover:bg-white/[0.04] transition-all duration-500 hover:-translate-y-1"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-road-500/10 flex items-center justify-center mb-5 group-hover:bg-road-500/20 group-hover:scale-105 transition-all duration-300">
                <ServiceIcon slug={service.slug} />
              </div>

              <h3 className="text-lg md:text-xl font-bold text-white mb-3 group-hover:text-road-400 transition-colors">
                {service.name}
              </h3>
              <p className="text-sm md:text-base text-asphalt-400 leading-relaxed group-hover:text-asphalt-300 transition-colors mb-6 flex-1">
                {SUMMARIES[service.slug]}
              </p>

              <span className="inline-flex items-center gap-2 text-sm font-bold text-road-400">
                تفاصيل الخدمة
                <HiOutlineArrowLeft
                  className="w-4 h-4 transition-transform group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </span>

              <div className="mt-5 h-0.5 w-12 bg-gradient-to-r from-road-500 to-transparent rounded-full group-hover:w-full transition-all duration-500" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
