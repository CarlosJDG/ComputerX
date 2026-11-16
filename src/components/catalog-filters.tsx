"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { categoryLabel } from "@/lib/format";

export function CatalogFilters({ categories }: { categories: string[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const current = params.get("categoria") || "todas";

  function select(value: string) {
    const next = new URLSearchParams(params.toString());
    if (value === "todas") next.delete("categoria");
    else next.set("categoria", value);
    const q = next.toString();
    router.push(q ? `/catalogo?${q}` : "/catalogo");
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => select("todas")}
        className={`rounded-lg border px-3 py-1.5 text-xs tracking-wide uppercase transition ${
          current === "todas"
            ? "border-cx-cyan bg-cx-cyan/15 text-cx-cyan"
            : "border-white/10 text-cx-muted hover:border-white/25 hover:text-white"
        }`}
      >
        Todas
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          type="button"
          onClick={() => select(cat)}
          className={`rounded-lg border px-3 py-1.5 text-xs tracking-wide uppercase transition ${
            current === cat
              ? "border-cx-cyan bg-cx-cyan/15 text-cx-cyan"
              : "border-white/10 text-cx-muted hover:border-white/25 hover:text-white"
          }`}
        >
          {categoryLabel(cat)}
        </button>
      ))}
    </div>
  );
}
