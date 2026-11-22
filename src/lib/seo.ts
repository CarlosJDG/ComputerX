import type { Product } from "@/lib/types";
import { STORE, WHATSAPP_LINES } from "@/lib/whatsapp";

export const SITE_URL = "https://computer-x.vercel.app";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function phoneE164(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("57") ? `+${digits}` : `+57${digits}`;
}

export function storeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ElectronicsStore",
    name: "ComputerX",
    slogan: "Transformando tu vida digital",
    url: SITE_URL,
    email: STORE.email,
    image: absoluteUrl("/brand/logo.jpg"),
    telephone: WHATSAPP_LINES.map((line) => phoneE164(line.phone)),
    areaServed: ["Ocaña", "Bogotá"],
    address: {
      "@type": "PostalAddress",
      addressCountry: "CO",
    },
    sameAs: [STORE.instagram, STORE.facebook, STORE.tiktok, STORE.youtube],
    contactPoint: WHATSAPP_LINES.map((line) => ({
      "@type": "ContactPoint",
      telephone: phoneE164(line.phone),
      contactType: "sales",
      availableLanguage: "Spanish",
    })),
  };
}

export function productJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    description: product.description,
    category: product.category,
    image: product.image ? absoluteUrl(product.image) : undefined,
    brand: { "@type": "Brand", name: "ComputerX" },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/producto/${product.slug}`),
      priceCurrency: "COP",
      price: product.price,
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: "ComputerX" },
    },
  };
}
