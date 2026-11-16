"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatCOP } from "@/lib/format";

export function CartLines() {
  const { items, setQty, removeItem } = useCart();

  if (!items.length) return null;

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item.productId}
          className="flex gap-3 rounded-2xl border border-white/10 bg-cx-panel/40 p-3"
        >
          <Link
            href={`/producto/${item.slug}`}
            className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-black/30"
          >
            {item.image ? (
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-contain p-1"
                sizes="80px"
              />
            ) : null}
          </Link>
          <div className="min-w-0 flex-1">
            <Link
              href={`/producto/${item.slug}`}
              className="line-clamp-2 text-sm font-medium text-white hover:text-cx-cyan"
            >
              {item.name}
            </Link>
            <p className="mt-1 text-sm text-cx-cyan">{formatCOP(item.price)}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Reducir cantidad"
                  disabled={item.qty <= 1}
                  onClick={() => setQty(item.productId, item.qty - 1)}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-black/30 text-xl text-white transition hover:border-cx-cyan/50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  −
                </button>
                <span
                  className="grid h-11 min-w-11 place-items-center rounded-xl border border-white/10 bg-black/20 px-2 font-display text-base text-white"
                  aria-live="polite"
                  aria-label={`Cantidad ${item.qty}`}
                >
                  {item.qty}
                </span>
                <button
                  type="button"
                  aria-label="Aumentar cantidad"
                  onClick={() => setQty(item.productId, item.qty + 1)}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-black/30 text-xl text-white transition hover:border-cx-cyan/50"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeItem(item.productId)}
                className="h-11 rounded-xl border border-red-400/40 px-4 text-sm font-medium text-red-200 transition hover:bg-red-500/10"
              >
                Quitar
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
