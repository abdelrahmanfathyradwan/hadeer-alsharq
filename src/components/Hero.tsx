import { DEFAULT_WHATSAPP_MESSAGE, whatsappHref } from "@/lib/site";
import Image from "next/image";
import { translations, type Locale } from "@/lib/translations";
import { HiPhone } from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";

export default function Hero({ locale = "ar" }: { locale?: Locale }) {
  const t = translations[locale];
  const dir = t.dir;

  return (
    <section
      id="home"
      dir={dir}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Images */}
      <div className="absolute inset-0">
        <Image
          src="/5.jpeg"
          alt="سفلتة طرق في جدة - شركة هدير الشرق للمقاولات العامة"
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={85}
        />
        {/* Multi-layer overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-asphalt-950/80 via-asphalt-950/60 to-asphalt-950/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-asphalt-950/50 via-transparent to-asphalt-950/50" />
        {/* Decorative road line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-road-500 to-transparent opacity-60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 lg:px-16 pt-24 pb-16 md:pt-32 md:pb-20">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="transition-all duration-700 opacity-100 translate-y-0">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-road-500/10 border border-road-500/20 text-road-400 text-xs md:text-sm font-semibold backdrop-blur-sm mb-6 md:mb-8">
              <span className="w-2 h-2 rounded-full bg-road-500 animate-pulse-glow" />
              {t.hero.badge}
            </span>
          </div>

          {/* Headline */}
          <div className="transition-all duration-700 delay-75 opacity-100 translate-y-0">
            <h2 className="text-road-400 text-2xl md:text-3xl font-bold mb-3 md:mb-5">
              {t.footer.companyName}
            </h2>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.4] mb-6 md:mb-8 transition-all duration-700 delay-150 opacity-100 translate-y-0 text-balance">
            <span className="text-white">{t.hero.title} </span>
            <span className="gradient-text">{t.hero.titleHighlight} </span>
            <br className="hidden md:block"/>
            <span className="text-white">{t.hero.titleEnd}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-asphalt-200 leading-relaxed max-w-2xl mb-8 md:mb-10 transition-all duration-700 delay-300 opacity-100 translate-y-0">
            {t.hero.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3 md:gap-4 mb-16 md:mb-20 transition-all duration-700 delay-[450ms] opacity-100 translate-y-0">
            <a
              href="tel:0565633240"
              className="group flex items-center gap-2.5 px-6 md:px-8 py-3.5 md:py-4 bg-gradient-to-r from-road-500 to-road-600 text-asphalt-950 font-bold text-sm md:text-base rounded-xl hover:from-road-400 hover:to-road-500 transition-all duration-300 shadow-xl shadow-road-500/25 hover:shadow-road-500/40 hover:-translate-y-0.5"
            >
              <HiPhone className="w-5 h-5 transition-transform group-hover:scale-110" />
              {t.hero.cta_call}
            </a>
            <a
              href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2.5 px-6 md:px-8 py-3.5 md:py-4 bg-green-600 hover:bg-green-500 text-white font-bold text-sm md:text-base rounded-xl transition-all duration-300 shadow-xl shadow-green-600/25 hover:shadow-green-500/40 hover:-translate-y-0.5"
            >
              <FaWhatsapp className="w-5 h-5 transition-transform group-hover:scale-110" />
              {t.hero.cta_whatsapp}
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 transition-all duration-700 delay-600 opacity-100 translate-y-0">
            {t.hero.stats.map((stat, i) => (
              <div
                key={i}
                className="glass-card rounded-xl p-4 md:p-5 text-center hover:border-road-500/20 transition-all duration-300 group"
              >
                <div className="text-2xl md:text-3xl lg:text-4xl font-black gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-asphalt-400 font-medium group-hover:text-asphalt-300 transition-colors">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-asphalt-400/40 flex justify-center pt-2">
          <div className="w-1 h-2.5 bg-road-500 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
