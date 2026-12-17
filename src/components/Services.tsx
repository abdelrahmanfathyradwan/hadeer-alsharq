import { translations, type Locale } from "@/lib/translations";
import SectionHeader from "@/components/SectionHeader";
import {
  HiOutlineBuildingOffice2,
  HiOutlineMap,
  HiOutlinePaintBrush,
} from "react-icons/hi2";
import { FaRoad } from "react-icons/fa";

function ServiceIcon({ type }: { type: string }) {
  const iconClass = "w-8 h-8 md:w-10 md:h-10 text-road-500";
  switch (type) {
    case "road":
      return <FaRoad className={iconClass} />;
    case "infrastructure":
      return <HiOutlineBuildingOffice2 className={iconClass} />;
    case "planning":
      return <HiOutlineMap className={iconClass} />;
    case "markings":
      return <HiOutlinePaintBrush className={iconClass} />;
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
          {t.services.items.map((service, i) => (
            <div
              key={i}
              className="group glass-card rounded-2xl p-6 md:p-8 hover:border-road-500/30 hover:bg-white/[0.04] transition-all duration-500 hover:-translate-y-1 opacity-100 translate-y-0"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-road-500/10 flex items-center justify-center mb-5 group-hover:bg-road-500/20 group-hover:scale-105 transition-all duration-300">
                <ServiceIcon type={service.icon} />
              </div>

              <h3 className="text-lg md:text-xl font-bold text-white mb-3 group-hover:text-road-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-sm md:text-base text-asphalt-400 leading-relaxed group-hover:text-asphalt-300 transition-colors">
                {service.description}
              </p>

              <div className="mt-6 h-0.5 w-12 bg-gradient-to-r from-road-500 to-transparent rounded-full group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
