import type { Metadata } from "next";
import { CategoryNav } from "@/components/category-nav";
import { ProductCard } from "@/components/product-card";
import { categoryLabel } from "@/lib/format";
import { getCategoryCounts, searchProducts } from "@/lib/products";

type Props = {
  searchParams: Promise<{ categoria?: string; q?: string }>;
};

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
  const { categoria, q } = await searchParams;
  const query = (q ?? "").trim();
  const categories = getCategoryCounts();
  const products = searchProducts(query, categoria);
  const title =
    categoria && categoria !== "todas"
      ? categoryLabel(categoria)
      : "Todo el catálogo";

  return (
    <div className="space-y-6">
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

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <CategoryNav
          categories={categories}
          current={categoria && categoria !== "todas" ? categoria : ""}
          query={query}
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
