import Link from "next/link";

export type CrumbItem = { name: string; href?: string };

export default function Breadcrumbs({ items }: { items: CrumbItem[] }) {
  return (
    <nav aria-label="مسار التنقل" className="text-sm text-asphalt-400 mb-8">
      <ol className="list-none p-0 m-0 flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.name}-${index}`} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link href={item.href} className="hover:text-road-400 transition-colors">
                  {item.name}
                </Link>
              ) : (
                <span
                  className={isLast ? "text-road-400" : undefined}
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.name}
                </span>
              )}
              {!isLast && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
