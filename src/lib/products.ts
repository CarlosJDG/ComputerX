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

export function getFeaturedProducts(limit = 8): Product[] {
  const priority = ["CELULARES", "PORTATIL", "PC ESCRITORIO", "SMART TV", "CONSOLAS"];
  const ranked = [...getAllProducts()].sort((a, b) => {
    const ai = priority.indexOf(a.category);
    const bi = priority.indexOf(b.category);
    const as = ai === -1 ? 99 : ai;
    const bs = bi === -1 ? 99 : bi;
    if (as !== bs) return as - bs;
    return b.price - a.price;
  });
  return ranked.slice(0, limit);
}

export function catalogStats() {
  const all = getAllProducts();
  return {
    total: all.length,
    withImage: all.filter((p) => p.image).length,
    categories: getCategories().length,
  };
}
