import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { categoryLabel, formatCOP } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/producto/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-cx-panel/60 transition hover:border-cx-cyan/40 hover:shadow-[0_0_28px_rgba(0,229,255,0.12)]"
    >
      <div className="relative aspect-square bg-gradient-to-b from-white/5 to-transparent">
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
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-[11px] tracking-wider text-cx-cyan uppercase">
          {categoryLabel(product.category)}
        </p>
        <h3 className="line-clamp-2 font-display text-sm font-medium leading-snug text-white">
          {product.name}
        </h3>
        <p className="mt-auto pt-2 font-display text-lg font-semibold text-cx-cyan">
          {formatCOP(product.price)}
        </p>
      </div>
    </Link>
  );
}
