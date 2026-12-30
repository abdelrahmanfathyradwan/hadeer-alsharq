import Link from "next/link";
import { translations, type Locale } from "@/lib/translations";
import { HiPhone, HiOutlinePhone, HiOutlineMapPin, HiHeart } from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";
import { servicesData } from "@/lib/services";
import { SITE } from "@/lib/site";

export default function Footer({ locale = "ar" }: { locale?: Locale }) {
  const t = translations[locale];
  const dir = t.dir;

  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/services", label: t.nav.services },
    { href: "/projects", label: t.nav.projects },
    { href: "/services/asphalt-paving/pricing", label: "أسعار السفلتة 2026" },
    { href: "/about", label: t.nav.about },
    { href: "/blog", label: t.nav.blog },
    { href: "/contact", label: t.nav.contact },
    { href: "/locations/makkah", label: "سفلتة الطرق في مكة المكرمة" },
    { href: "/locations/taif", label: "سفلتة الطرق في الطائف" },
  ];

  const serviceLinks = [
    ...servicesData.map((service) => ({ label: service.name, href: service.path })),
    { label: "أسعار سفلتة الطرق 2026", href: "/services/asphalt-paving/pricing" },
  ];

  return (
    <footer dir={dir} className="relative bg-asphalt-950 border-t border-white/5">
      {/* CTA Banner */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-12 md:py-16">
          <div className="relative glass-card rounded-2xl md:rounded-3xl p-8 md:p-12 text-center overflow-hidden">
            {/* Decorative */}
            <div className="absolute inset-0 bg-gradient-to-br from-road-500/5 via-transparent to-road-600/5" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-road-500/50 to-transparent" />

            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-4">
                {locale === "ar"
                  ? "هل لديك مشروع؟ تواصل معنا الآن"
                  : "Have a project? Contact us now"}
              </h3>
              <p className="text-asphalt-400 text-sm md:text-base max-w-xl mx-auto mb-8">
                {locale === "ar"
                  ? "احصل على استشارة مجانية وعرض سعر لمشروعك. فريقنا جاهز لخدمتك على مدار الساعة"
                  : "Get a free consultation and quote for your project. Our team is ready to serve you 24/7"}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
                <a
                  href="tel:0565633240"
                  className="flex items-center gap-2 px-6 md:px-8 py-3 md:py-3.5 bg-gradient-to-r from-road-500 to-road-600 text-asphalt-950 font-bold text-sm md:text-base rounded-xl hover:from-road-400 hover:to-road-500 transition-all shadow-lg shadow-road-500/20"
                >
                  <HiPhone className="w-5 h-5" />
                  {t.cta.callNow}
                </a>
                <a
                  href="https://wa.me/966565633240"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 md:px-8 py-3 md:py-3.5 bg-green-600 hover:bg-green-500 text-white font-bold text-sm md:text-base rounded-xl transition-all shadow-lg shadow-green-600/20"
                >
                  <FaWhatsapp className="w-5 h-5" />
                  {t.cta.whatsapp}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-road-400 to-road-600 flex items-center justify-center font-extrabold text-asphalt-950 text-sm">
                هـ
              </div>
              <div>
                <div className="text-sm font-bold text-white leading-tight">
                  {locale === "ar" ? "هدير الشرق" : "Hadeer Al Sharq"}
                </div>
                <div className="text-[10px] text-asphalt-500">
                  {locale === "ar" ? "للمقاولات العامة" : "General Contracting"}
                </div>
              </div>
            </div>
            <p className="text-sm text-asphalt-400 leading-relaxed">
              {t.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">{t.footer.quickLinks}</h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-asphalt-400 hover:text-road-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">{t.footer.ourServices}</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="text-sm text-asphalt-400 hover:text-road-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">{t.footer.contactUs}</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="tel:0565633240" className="inline-flex items-center gap-2 text-sm text-asphalt-400 hover:text-road-400 transition-colors" dir="ltr">
                  <HiOutlinePhone className="w-4 h-4 text-road-400 shrink-0" />
                  <span>0565633240</span>
                </a>
              </li>
              <li>
                <a href="tel:0568515785" className="inline-flex items-center gap-2 text-sm text-asphalt-400 hover:text-road-400 transition-colors" dir="ltr">
                  <HiOutlinePhone className="w-4 h-4 text-road-400 shrink-0" />
                  <span>0568515785</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/966565633240"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-asphalt-400 hover:text-road-400 transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-green-500 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-asphalt-400">
                <HiOutlineMapPin className="mt-0.5 w-4 h-4 text-road-400 shrink-0" />
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-road-400 transition-colors leading-relaxed"
                >
                  {SITE.address.full}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-asphalt-400">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-road-400" aria-hidden="true" />
                <span>{SITE.hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-asphalt-500 text-center md:text-start">
            © {currentYear} {t.footer.companyName}. {t.footer.rights}.
          </p>
          <div className="flex items-center gap-1 text-xs text-asphalt-600">
            <span>Built with</span>
            <HiHeart className="w-3.5 h-3.5 text-road-500" />
            <span>in Jeddah</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
