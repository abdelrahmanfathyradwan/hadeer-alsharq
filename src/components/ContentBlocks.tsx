import Link from "next/link";
import { HiOutlineArrowLeft, HiPhone } from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";
import { SITE, telHref, whatsappHref } from "@/lib/site";

export function DataTable({
  caption,
  head,
  rows,
}: {
  caption?: string;
  head: string[];
  rows: string[][];
}) {
  return (
    <figure className="my-6 not-prose">
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
        <table className="w-full min-w-[560px] border-collapse text-sm text-start">
          <thead className="bg-white/[0.04]">
            <tr>
              {head.map((cell) => (
                <th
                  key={cell}
                  scope="col"
                  className="whitespace-nowrap px-4 py-3.5 text-start font-bold text-road-400 border-b border-white/10"
                >
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="align-top">
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`px-4 py-3.5 border-t border-white/5 leading-relaxed ${
                      cellIndex === 0 ? "font-semibold text-white" : "text-asphalt-300"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs text-asphalt-400 text-pretty">{caption}</figcaption>
      )}
    </figure>
  );
}

export function AnswerBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative rounded-2xl border border-road-500/20 bg-road-500/[0.06] p-5 md:p-6 my-5">
      <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold text-road-400">
        <span className="h-1.5 w-1.5 rounded-full bg-road-400" aria-hidden="true" />
        الإجابة المختصرة
      </span>
      <p className="text-base md:text-lg text-asphalt-100 leading-relaxed text-pretty">{children}</p>
    </div>
  );
}

export type LinkPillItem = { label: string; href: string; description?: string };

export function LinkPills({ items, title }: { items: LinkPillItem[]; title?: string }) {
  return (
    <section className="mt-14 border-t border-white/5 pt-10">
      {title && <h2 className="text-xl font-bold text-white mb-5 text-center">{title}</h2>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((item) => (
          <Link
            key={item.href + item.label}
            href={item.href}
            className="group glass-card flex items-start justify-between gap-3 rounded-xl border border-white/5 p-4 md:p-5 hover:border-road-500/30 hover:bg-white/[0.04] transition-all"
          >
            <span>
              <span className="block text-sm md:text-base font-bold text-white group-hover:text-road-400 transition-colors">
                {item.label}
              </span>
              {item.description && (
                <span className="mt-1 block text-xs md:text-sm text-asphalt-400 leading-relaxed">
                  {item.description}
                </span>
              )}
            </span>
            <HiOutlineArrowLeft
              className="mt-1 w-4 h-4 shrink-0 text-road-400 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function CtaBand({
  title,
  text,
  whatsappMessage,
}: {
  title: string;
  text: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="mt-16 rounded-3xl border border-road-500/20 bg-gradient-to-br from-road-500/10 via-white/[0.02] to-transparent p-6 md:p-10 text-center">
      <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3 text-balance">{title}</h2>
      <p className="text-sm md:text-base text-asphalt-300 max-w-2xl mx-auto mb-7 text-pretty">{text}</p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href={telHref(SITE.phones[0].intl)}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-road-500 to-road-600 px-6 py-3.5 text-sm md:text-base font-bold text-asphalt-950 hover:from-road-400 hover:to-road-500 transition-all shadow-lg shadow-road-500/20"
        >
          <HiPhone className="w-5 h-5" aria-hidden="true" />
          اتصل الآن: {SITE.phones[0].display}
        </a>
        <a
          href={whatsappHref(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm md:text-base font-bold text-white hover:bg-green-500 transition-all shadow-lg shadow-green-600/20"
        >
          <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
          اطلب عرض سعر على واتساب
        </a>
      </div>
    </section>
  );
}

export function RelatedCities({ slugs, title = "أيضاً في مدن أخرى" }: { slugs: string[]; title?: string }) {
  if (!slugs.length) return null;
  return (
    <section className="mt-10">
      <h2 className="text-base font-bold text-white mb-3">{title}</h2>
      <div className="flex flex-wrap gap-3">
        {slugs.map((slug) => {
          const labels: Record<string, string> = {
            makkah: "سفلتة الطرق في مكة المكرمة",
            taif: "سفلتة الطرق في الطائف",
            hail: "سفلتة الطرق في حائل",
          };
          return (
            <Link
              key={slug}
              href={`/locations/${slug}`}
              className="rounded-xl border border-white/10 bg-asphalt-900 px-5 py-3 text-sm font-semibold text-asphalt-200 hover:text-road-400 hover:border-road-500/30 transition-all"
            >
              {labels[slug] ?? slug}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
