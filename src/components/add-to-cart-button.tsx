"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/types";

export function AddToCartButton({
  product,
  className = "",
  label = "Agregar al carrito",
}: {
  product: Product;
  className?: string;
  label?: string;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        addItem(product, 1);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1600);
      }}
      className={`rounded-xl bg-cx-cyan px-5 py-3 font-display text-sm font-semibold tracking-wide text-cx-bg transition hover:bg-white ${className}`}
    >
      {added ? "Agregado" : label}
    </button>
  );
}
