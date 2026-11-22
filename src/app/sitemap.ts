import type { MetadataRoute } from "next";
import { getAllProducts, getCategories } from "@/lib/products";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl("/catalogo"), lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: absoluteUrl("/licencias"), lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: absoluteUrl("/tutoriales"), lastModified: now, changeFrequency: "weekly", priority: 0.5 },
  ];

  const categories: MetadataRoute.Sitemap = getCategories().map((category) => ({
    url: absoluteUrl(`/catalogo?categoria=${encodeURIComponent(category)}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const products: MetadataRoute.Sitemap = getAllProducts().map((product) => ({
    url: absoluteUrl(`/producto/${product.slug}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...pages, ...categories, ...products];
}
