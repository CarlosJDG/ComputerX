import Link from "next/link";
import { categoryLabel } from "@/lib/format";

function hrefFor(category: string | null, query: string) {
  const params = new URLSearchParams();
  if (category) params.set("categoria", category);
  if (query) params.set("q", query);
  const value = params.toString();
  return value ? `/catalogo?${value}` : "/catalogo";
}

export function CategoryNav({
  categories,
  current,
  query,
}: {
  categories: { category: string; count: number }[];
  current: string;
  query: string;
}) {
  const items = [
    { category: "", label: "Todas", count: categories.reduce((sum, item) => sum + item.count, 0) },
    ...categories.map((item) => ({
      category: item.category,
      label: categoryLabel(item.category),
      count: item.count,
    })),
  ];

  return (
    <>
      <details className="rounded-2xl border border-white/10 bg-cx-panel/40 lg:hidden">
        <summary className="cursor-pointer px-4 py-3 text-sm font-medium text-white">
          Categorías
          {current ? ` · ${categoryLabel(current)}` : ""}
        </summary>
        <nav className="max-h-72 space-y-1 overflow-y-auto px-2 pb-3">
          {items.map((item) => (
            <CategoryLink
              key={item.category || "todas"}
              href={hrefFor(item.category || null, query)}
              label={item.label}
              count={item.count}
              active={(current || "") === item.category}
            />
          ))}
        </nav>
      </details>

      <nav className="sticky top-36 hidden max-h-[calc(100vh-10rem)] space-y-1 overflow-y-auto pr-2 lg:block">
        <p className="px-3 pb-2 text-xs tracking-[0.16em] text-cx-muted uppercase">
          Categorías
        </p>
        {items.map((item) => (
          <CategoryLink
            key={`side-${item.category || "todas"}`}
            href={hrefFor(item.category || null, query)}
            label={item.label}
            count={item.count}
            active={(current || "") === item.category}
          />
        ))}
      </nav>
    </>
  );
}

function CategoryLink({
  href,
  label,
  count,
  active,
}: {
  href: string;
  label: string;
  count: number;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition ${
        active
          ? "bg-cx-cyan/15 text-cx-cyan"
          : "text-white/80 hover:bg-white/5 hover:text-white"
      }`}
    >
      <span>{label}</span>
      <span className="text-xs text-cx-muted">{count}</span>
    </Link>
  );
}
