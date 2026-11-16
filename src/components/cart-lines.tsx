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
            <div className="mt-2 flex items-center gap-2">
              <label className="flex items-center gap-2 text-xs text-cx-muted">
                Cant.
                <input
                  type="number"
                  min={1}
                  value={item.qty}
                  onChange={(e) =>
                    setQty(item.productId, Math.max(1, Number(e.target.value) || 1))
                  }
                  className="w-16 rounded-lg border border-white/10 bg-black/30 px-2 py-1 text-white"
                />
              </label>
              <button
                type="button"
                onClick={() => removeItem(item.productId)}
                className="text-xs text-red-300 hover:underline"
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
