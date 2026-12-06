"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/types";
import { useShop } from "@/context/ShopContext";

export function AddToCart({ product }: { product: Product }) {
  const { addToCart } = useShop();
  const [qty, setQty] = useState(1);
  const outOfStock = product.availability === "out-of-stock";

  return (
    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
      <div className="flex items-center justify-between rounded-full border border-mist bg-white sm:w-36">
        <button className="p-3 hover:text-accent" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>
          <Minus className="h-4 w-4" />
        </button>
        <span className="font-semibold" aria-live="polite">{qty}</span>
        <button className="p-3 hover:text-accent" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(10, q + 1))}>
          <Plus className="h-4 w-4" />
        </button>
      </div>
      <button
        onClick={() => addToCart(product, qty)}
        disabled={outOfStock}
        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:bg-mist disabled:text-body"
      >
        <ShoppingBag className="h-4 w-4" /> Add to cart
      </button>
    </div>
  );
}
