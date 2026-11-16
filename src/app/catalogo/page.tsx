import { Suspense } from "react";
import { CatalogFilters } from "@/components/catalog-filters";
import { ProductCard } from "@/components/product-card";
import { categoryLabel } from "@/lib/format";
import { getCategories, getProductsByCategory } from "@/lib/products";

export const metadata = {
  title: "Catálogo",
};

type Props = {
  searchParams: Promise<{ categoria?: string }>;
};

export default async function CatalogoPage({ searchParams }: Props) {
  const { categoria } = await searchParams;
  const categories = getCategories();
  const products = getProductsByCategory(categoria);
  const title =
    categoria && categoria !== "todas"
      ? categoryLabel(categoria)
      : "Todo el catálogo";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-wide">
          Catálogo
        </h1>
        <p className="mt-2 text-cx-muted">
          {title} · {products.length} producto{products.length === 1 ? "" : "s"}
        </p>
      </div>

      <Suspense fallback={<div className="h-10 animate-pulse rounded-lg bg-white/5" />}>
        <CatalogFilters categories={categories} />
      </Suspense>

      {products.length === 0 ? (
        <p className="text-cx-muted">No hay productos en esta categoría.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
