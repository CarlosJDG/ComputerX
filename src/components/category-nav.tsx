import Link from "next/link";
import { categoryLabel } from "@/lib/format";

function hrefFor(category: string | null, query: string, orden: string) {
  const params = new URLSearchParams();
  if (category) params.set("categoria", category);
  if (query) params.set("q", query);
  if (orden) params.set("orden", orden);
  const value = params.toString();
  return value ? `/catalogo?${value}` : "/catalogo";
}

export function CategoryNav({
  categories,
  current,
  query,
  orden = "",
  fitHero = false,
}: {
  categories: { category: string; count: number }[];
  current: string;
  query: string;
  orden?: string;
  fitHero?: boolean;
}) {
  const items = [
    {
      category: "",
      label: "Todas",
      count: categories.reduce((sum, item) => sum + item.count, 0),
    },
    ...categories.map((item) => ({
      category: item.category,
      label: categoryLabel(item.category),
      count: item.count,
    })),
  ];

  function links(prefix: string) {
    return (
      <nav className="space-y-0.5 p-2">
        {items.map((item) => (
          <CategoryLink
            key={`${prefix}-${item.category || "todas"}`}
            href={hrefFor(item.category || null, query, orden)}
            label={item.label}
            count={item.count}
            active={(current || "") === item.category}
          />
        ))}
      </nav>
    );
  }

  return (
    <>
      <details className="rounded-2xl border border-white/10 bg-[#0b1224] lg:hidden">
        <summary className="cursor-pointer px-4 py-3 text-sm font-medium tracking-[0.14em] text-white uppercase">
          Categorías
          {current ? ` · ${categoryLabel(current)}` : ""}
        </summary>
        <div className="max-h-72 overflow-y-auto border-t border-white/10">{links("m")}</div>
      </details>

      {fitHero ? (
        <div className="relative hidden h-full min-h-0 lg:block">
          <div className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224]">
            <MenuHeading />
            <div className="min-h-0 flex-1 overflow-y-auto">{links("hero")}</div>
          </div>
        </div>
      ) : (
        <div className="sticky top-36 hidden max-h-[calc(100vh-10rem)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] lg:flex">
          <MenuHeading />
          <div className="min-h-0 flex-1 overflow-y-auto">{links("side")}</div>
        </div>
      )}
    </>
  );
}

function MenuHeading() {
  return (
    <div className="flex items-center justify-between border-b border-white/10 px-3 py-2.5">
      <p className="text-xs font-semibold tracking-[0.16em] text-white uppercase">
        Categorías
      </p>
      <span className="text-cx-cyan" aria-hidden="true">
        ▾
      </span>
    </div>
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
      className={`flex items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-sm transition ${
        active
          ? "bg-cx-cyan/15 text-cx-cyan"
          : "text-white/85 hover:bg-white/5 hover:text-white"
      }`}
    >
      <span className="min-w-0 leading-snug">{label}</span>
      <span className={`shrink-0 text-xs ${active ? "text-cx-cyan" : "text-cx-muted"}`}>
        {count}
      </span>
    </Link>
  );
}
