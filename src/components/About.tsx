import Image from "next/image";
import { translations, type Locale } from "@/lib/translations";
import SectionHeader from "@/components/SectionHeader";
import {
  HiOutlineShieldCheck,
  HiOutlineClock,
  HiOutlineStar,
  HiOutlineLightBulb,
} from "react-icons/hi2";

function ValueIcon({ index }: { index: number }) {
  const icons = [
    <HiOutlineShieldCheck key="q" className="w-6 h-6 text-road-500" />,
    <HiOutlineClock key="e" className="w-6 h-6 text-road-500" />,
    <HiOutlineStar key="r" className="w-6 h-6 text-road-500" />,
    <HiOutlineLightBulb key="i" className="w-6 h-6 text-road-500" />,
  ];
  return icons[index] || null;
}

export default function About({ locale = "ar", as = "h2" }: { locale?: Locale; as?: "h1" | "h2" }) {
  const t = translations[locale];
  const dir = t.dir;

  return (
    <section
      id="about"
      dir={dir}
      className="relative py-20 md:py-28 bg-asphalt-900"
    >
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="transition-all duration-700 opacity-100 translate-y-0">
          <SectionHeader
            badge={t.about.badge}
            title={t.about.title}
            titleHighlight={t.about.titleHighlight}
            as={as}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1 transition-all duration-700 delay-200 opacity-100 translate-x-0">
            <div className="space-y-4 md:space-y-5 mb-8 md:mb-10">
              {t.about.paragraphs.map((p, i) => (
                <p key={i} className="text-sm md:text-base text-asphalt-300 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {t.about.values.map((val, i) => (
                <div
                  key={i}
                  className="glass-card rounded-xl p-4 md:p-5 hover:border-road-500/20 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-road-500/10 flex items-center justify-center mb-3 group-hover:bg-road-500/20 transition-colors">
                    <ValueIcon index={i} />
                  </div>
                  <h4 className="text-sm md:text-base font-bold text-white mb-1">
                    {val.title}
                  </h4>
                  <p className="text-xs md:text-sm text-asphalt-400 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Image Collage */}
          <div className="order-1 lg:order-2 transition-all duration-700 delay-300 opacity-100 translate-x-0">
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <div className="space-y-3 md:space-y-4">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                  <Image
                    src="/1.jpeg"
                    alt="Road construction team working in Jeddah - Hadeer Al Sharq"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                  />
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <Image
                    src="/18.jpeg"
                    alt="Infrastructure development project by Hadeer Al Sharq"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="space-y-3 md:space-y-4 pt-8">
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <Image
                    src="/2.jpeg"
                    alt="Asphalt paving equipment used in Jeddah road construction"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                  />
                </div>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                  <Image
                    src="/4.jpeg"
                    alt="Completed road project in Saudi Arabia"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
