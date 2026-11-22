import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogSort } from "@/components/catalog-sort";
import { CategoryNav } from "@/components/category-nav";
import { ProductCard } from "@/components/product-card";
import { categoryLabel } from "@/lib/format";
import { getCategoryCounts, searchProducts } from "@/lib/products";
import type { Product } from "@/lib/types";

type Props = {
  searchParams: Promise<{ categoria?: string; q?: string; orden?: string }>;
};

function sortProducts(products: Product[], orden: string): Product[] {
  const list = [...products];
  if (orden === "az") {
    list.sort((a, b) => a.name.localeCompare(b.name, "es"));
  } else if (orden === "za") {
    list.sort((a, b) => b.name.localeCompare(a.name, "es"));
  } else if (orden === "precio-desc") {
    list.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name, "es"));
  } else if (orden === "precio-asc") {
    list.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name, "es"));
  }
  return list;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { categoria, q } = await searchParams;
  const query = (q ?? "").trim();
  if (query) {
    return {
      title: "Catálogo",
      robots: { index: false, follow: true },
    };
  }
  const named = categoria && categoria !== "todas";
  const label = named ? categoryLabel(categoria) : "Catálogo";
  return {
    title: label,
    description: named
      ? `${label} en ComputerX. Equipos y repuestos con pedido por WhatsApp. Ocaña y Bogotá.`
      : "Catálogo ComputerX. PCs, componentes, celulares y repuestos. Pedidos por WhatsApp. Ocaña y Bogotá.",
    alternates: {
      canonical: named
        ? `/catalogo?categoria=${encodeURIComponent(categoria)}`
        : "/catalogo",
    },
  };
}

export default async function CatalogoPage({ searchParams }: Props) {
  const { categoria, q, orden } = await searchParams;
  const query = (q ?? "").trim();
  const sort = orden ?? "";
  const categories = getCategoryCounts();
  const products = sortProducts(searchProducts(query, categoria), sort);
  const title =
    categoria && categoria !== "todas"
      ? categoryLabel(categoria)
      : "Todo el catálogo";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-wide">
            Catálogo
          </h1>
          <p className="mt-2 text-cx-muted">
            {title}
            {query ? ` · “${query}”` : ""} · {products.length} producto
            {products.length === 1 ? "" : "s"}
          </p>
        </div>
        <Suspense>
          <CatalogSort />
        </Suspense>
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <CategoryNav
          categories={categories}
          current={categoria && categoria !== "todas" ? categoria : ""}
          query={query}
          orden={sort}
        />

        {products.length === 0 ? (
          <p className="text-cx-muted">
            No hay productos con esa búsqueda. Prueba otra referencia o entra a
            una categoría.
          </p>
        ) : (
          <div className="grid grid-cols-2 items-start gap-3 self-start xl:grid-cols-3 xl:gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
