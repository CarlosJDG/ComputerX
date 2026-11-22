import productsJson from "@/data/products.json";
import type { Product } from "@/lib/types";

const products = productsJson as Product[];

export function getAllProducts(): Product[] {
  return products.filter((p) => p.active);
}

export function getProductBySlug(slug: string): Product | undefined {
  return getAllProducts().find((p) => p.slug === slug);
}

export function getProductById(id: number): Product | undefined {
  return getAllProducts().find((p) => p.id === id);
}

export function getCategories(): string[] {
  return [...new Set(getAllProducts().map((p) => p.category))].sort((a, b) =>
    a.localeCompare(b, "es"),
  );
}

export function getProductsByCategory(category?: string | null): Product[] {
  const all = getAllProducts();
  if (!category || category === "todas") return all;
  return all.filter((p) => p.category === category);
}

const FEATURED_CATEGORIES = [
  "Computadores y Portátiles",
  "Componentes de PC",
  "Monitores y Pantallas",
  "Almacenamiento",
  "Celulares y Movilidad",
  "Periféricos y Audio",
  "Consolas y Gaming",
  "Electrodomésticos y Hogar",
];

/** Una referencia por línea (torre, portátil, componentes, monitor, un celular). */
export function getFeaturedProducts(limit = 8): Product[] {
  const withPhoto = getAllProducts().filter((p) => p.image);
  const picked: Product[] = [];
  for (const category of FEATURED_CATEGORIES) {
    const best = withPhoto
      .filter((p) => p.category === category)
      .sort((a, b) => b.price - a.price)[0];
    if (best) picked.push(best);
    if (picked.length >= limit) break;
  }
  return picked;
}

export function getCategoryCounts(): { category: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const product of getAllProducts()) {
    counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => a.category.localeCompare(b.category, "es"));
}

function fold(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

export function searchProducts(
  query?: string | null,
  category?: string | null,
): Product[] {
  const base = getProductsByCategory(category);
  const needle = fold((query ?? "").trim());
  if (!needle) return base;
  return base.filter((product) =>
    fold(
      `${product.name} ${product.sku} ${product.category} ${product.description}`,
    ).includes(needle),
  );
}

export function catalogStats() {
  const all = getAllProducts();
  return {
    total: all.length,
    withImage: all.filter((p) => p.image).length,
    categories: getCategories().length,
  };
}
