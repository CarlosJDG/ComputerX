import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { categoryLabel, formatCOP } from "@/lib/format";
import type { Product } from "@/lib/types";
import { whatsappLink } from "@/lib/whatsapp";

export function ProductCard({ product }: { product: Product }) {
  const ask = whatsappLink(
    `Hola ComputerX, me interesa ${product.name} (${formatCOP(product.price)}). ¿Está disponible?`,
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-cx-panel/60 transition hover:border-cx-cyan/40 hover:shadow-[0_0_28px_rgba(0,229,255,0.12)]">
      <Link
        href={`/producto/${product.slug}`}
        className="relative aspect-square bg-gradient-to-b from-white/5 to-transparent"
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain p-4 transition duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-cx-muted">
            Sin foto
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <p className="text-[11px] tracking-wider text-cx-cyan uppercase">
          {categoryLabel(product.category)}
        </p>
        <Link href={`/producto/${product.slug}`}>
          <h3 className="line-clamp-2 font-display text-sm font-medium leading-snug text-white hover:text-cx-cyan">
            {product.name}
          </h3>
        </Link>
        <p className="font-display text-lg font-semibold text-cx-cyan">
          {formatCOP(product.price)}
        </p>
        <div className="mt-auto flex flex-col gap-2 pt-1">
          <AddToCartButton
            product={product}
            label="Añadir al carrito"
            className="w-full px-2 py-2.5 text-xs sm:text-sm"
          />
          <a
            href={ask}
            target="_blank"
            rel="noreferrer"
            className="w-full rounded-xl border border-cx-cyan/40 px-2 py-2.5 text-center text-xs font-medium text-cx-cyan transition hover:bg-cx-cyan/10 sm:text-sm"
          >
            Preguntar por WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
