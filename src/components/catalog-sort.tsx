"use client";

import { useRouter, useSearchParams } from "next/navigation";

const OPTIONS = [
  { value: "", label: "Ordenar" },
  { value: "az", label: "A → Z" },
  { value: "za", label: "Z → A" },
  { value: "precio-desc", label: "Precio: mayor a menor" },
  { value: "precio-asc", label: "Precio: menor a mayor" },
];

export function CatalogSort() {
  const params = useSearchParams();
  const router = useRouter();
  const orden = params.get("orden") ?? "";

  function onChange(value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set("orden", value);
    else next.delete("orden");
    const query = next.toString();
    router.push(query ? `/catalogo?${query}` : "/catalogo");
  }

  return (
    <label className="block text-sm text-cx-muted">
      <span className="sr-only">Ordenar productos</span>
      <select
        value={orden}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-cx-cyan"
      >
        {OPTIONS.map((option) => (
          <option key={option.value || "default"} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
