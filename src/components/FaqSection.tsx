import type { FaqItem } from "@/lib/seo";
import { HiChevronDown } from "react-icons/hi2";

export default function FaqSection({
  items,
  title,
  id = "faq",
  intro,
}: {
  items: FaqItem[];
  title: string;
  id?: string;
  intro?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-16 border-t border-white/5 pt-12">
      <h2 id={`${id}-title`} className="text-2xl sm:text-3xl font-extrabold text-white mb-3 text-center text-balance">
        {title}
      </h2>
      {intro && (
        <p className="text-sm text-asphalt-400 text-center max-w-2xl mx-auto mb-8 text-pretty">{intro}</p>
      )}
      <div className="space-y-4">
        {items.map((item, index) => (
          <details
            key={item.q}
            className="group glass-card rounded-2xl border border-white/5 overflow-hidden"
            open={index === 0}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 md:p-6 hover:bg-white/5 transition-colors [&::-webkit-details-marker]:hidden">
              <h3 className="text-base md:text-lg font-bold text-white text-start">{item.q}</h3>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-road-500/10 text-road-500 transition-transform duration-300 group-open:rotate-180">
                <HiChevronDown className="w-5 h-5" aria-hidden="true" />
              </span>
            </summary>
            <div className="border-t border-white/5 px-5 pb-5 pt-4 md:px-6 md:pb-6 text-sm md:text-base text-asphalt-300 leading-relaxed">
              <p>{item.a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
