import Image from "next/image";

/** Company emblem plus wordmark, recoloured from the original logo for dark backgrounds. */
export default function Logo({ locale = "ar" }: { locale?: "ar" | "en" }) {
  return (
    <span className="flex items-center gap-2.5">
      <Image
        src="/images/emblem-light.png"
        alt=""
        width={860}
        height={408}
        sizes="104px"
        loading="eager"
        className="h-9 w-auto md:h-11 transition-transform group-hover:scale-105"
      />
      <span className="block">
        <span className="block font-heading text-sm md:text-base font-bold text-white leading-tight">
          {locale === "ar" ? "هدير الشرق" : "Hadeer Al Sharq"}
        </span>
        <span className="block text-[10px] md:text-xs text-asphalt-400 leading-tight">
          {locale === "ar" ? "للمقاولات العامة" : "General Contracting"}
        </span>
      </span>
    </span>
  );
}
