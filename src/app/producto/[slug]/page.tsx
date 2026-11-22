import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductCard } from "@/components/product-card";
import { categoryLabel, formatCOP } from "@/lib/format";
import {
  getAllProducts,
  getProductBySlug,
  getProductsByCategory,
} from "@/lib/products";
import { productJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Producto" };
  const description = product.description.slice(0, 160);
  return {
    title: product.name,
    description,
    alternates: { canonical: `/producto/${product.slug}` },
    openGraph: {
      title: product.name,
      description,
      url: `/producto/${product.slug}`,
      images: product.image ? [{ url: product.image }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(product)) }}
      />
      <div className="text-sm text-cx-muted">
        <Link href="/catalogo" className="hover:text-cx-cyan">
          Catálogo
        </Link>
        <span className="mx-2">/</span>
        <Link
          href={`/catalogo?categoria=${encodeURIComponent(product.category)}`}
          className="hover:text-cx-cyan"
        >
          {categoryLabel(product.category)}
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-cx-panel/50">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              className="object-contain p-8"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-cx-muted">
              Imagen no disponible
            </div>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <p className="text-xs tracking-[0.2em] text-cx-cyan uppercase">
            {categoryLabel(product.category)} · {product.sku}
          </p>
          <h1 className="font-display text-2xl font-semibold leading-snug sm:text-3xl">
            {product.name}
          </h1>
          <p className="font-display text-3xl text-cx-cyan">
            {formatCOP(product.price)}
          </p>
          <p className="leading-relaxed text-cx-muted">{product.description}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <AddToCartButton product={product} />
            <Link
              href="/carrito"
              className="rounded-xl border border-white/15 px-5 py-3 text-sm text-white transition hover:border-cx-cyan/40"
            >
              Ver carrito
            </Link>
          </div>
          <p className="text-xs text-cx-muted">
            Garantía según factura ComputerX. Presenta factura y empaque para
            trámites.
          </p>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="space-y-4">
          <h2 className="font-display text-xl">También en {categoryLabel(product.category)}</h2>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
