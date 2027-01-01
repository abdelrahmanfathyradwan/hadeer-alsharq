import { translations, type Locale } from "@/lib/translations";
import SectionHeader from "@/components/SectionHeader";
import { HiOutlinePhone, HiOutlineMapPin } from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";
import { DEFAULT_WHATSAPP_MESSAGE, SITE, whatsappHref } from "@/lib/site";

export default function Contact({ locale = "ar", as = "h2" }: { locale?: Locale; as?: "h1" | "h2" }) {
  const t = translations[locale];
  const dir = t.dir;

  const contactCards = [
    {
      icon: <HiOutlinePhone className="w-6 h-6" />,
      label: t.contact.info.phone1Label,
      value: "0565633240",
      href: "tel:0565633240",
      color: "road",
    },
    {
      icon: <HiOutlinePhone className="w-6 h-6" />,
      label: t.contact.info.phone2Label,
      value: "0568515785",
      href: "tel:0568515785",
      color: "road",
    },
    {
      icon: <FaWhatsapp className="w-6 h-6" />,
      label: t.contact.info.whatsappLabel,
      value: "0565633240",
      href: whatsappHref(DEFAULT_WHATSAPP_MESSAGE),
      color: "green",
    },
    {
      icon: <HiOutlineMapPin className="w-6 h-6" />,
      label: t.contact.info.locationLabel,
      value: SITE.address.full,
      href: SITE.mapsUrl,
      color: "blue",
    },
  ];

  return (
    <section
      id="contact"
      dir={dir}
      className="relative py-20 md:py-28 bg-asphalt-950"
    >
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="transition-all duration-700 opacity-100 translate-y-0">
          <SectionHeader
            badge={t.contact.badge}
            title={t.contact.title}
            titleHighlight={t.contact.titleHighlight}
            subtitle={t.contact.subtitle}
            as={as}
          />
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-3xl mx-auto transition-all duration-700 delay-200 opacity-100 translate-y-0">
          {contactCards.map((card, i) => (
            <a
              key={i}
              href={card.href}
              target={card.href.startsWith("http") ? "_blank" : undefined}
              rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-center gap-4 glass-card rounded-xl p-4 md:p-5 hover:border-road-500/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  card.color === "green"
                    ? "bg-green-500/10 text-green-500 group-hover:bg-green-500/20"
                    : card.color === "blue"
                    ? "bg-blue-500/10 text-blue-500 group-hover:bg-blue-500/20"
                    : "bg-road-500/10 text-road-500 group-hover:bg-road-500/20"
                }`}
              >
                {card.icon}
              </div>
              <div>
                <div className="text-xs text-asphalt-500 font-medium mb-0.5">
                  {card.label}
                </div>
                <div
                  className={`font-bold text-white group-hover:text-road-400 transition-colors leading-snug ${
                    card.color === "blue" ? "text-sm" : "text-base"
                  }`}
                  dir={card.color === "blue" ? "rtl" : "ltr"}
                >
                  {card.value}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
