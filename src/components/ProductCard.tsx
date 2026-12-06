"use client";

import Link from "next/link";
import { Eye, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/types";
import { formatNaira } from "@/lib/format";
import { useShop } from "@/context/ShopContext";
import { ProductImage } from "./ProductImage";
import { AvailabilityBadge } from "./AvailabilityBadge";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useShop();
  const outOfStock = product.availability === "out-of-stock";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-mist bg-white transition-shadow hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.18)]">
      <Link
        href={`/product/${product.slug}`}
        className="relative block bg-canvas"
        aria-label={`View details for ${product.name}`}
      >
        <ProductImage product={product} className="aspect-[4/4.2] [&>div]:h-[78%]" />
        <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-body ring-1 ring-black/5">
          Demo item
        </span>
        {product.previousPrice && (
          <span className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            Sale
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">{product.brand}</p>
        <h3 className="mt-1 text-base font-bold leading-snug text-ink sm:text-[17px]">
          <Link href={`/product/${product.slug}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>

        <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <span className="text-lg font-extrabold text-ink">{formatNaira(product.price)}</span>
          {product.previousPrice && (
            <span className="text-sm text-body/70 line-through">{formatNaira(product.previousPrice)}</span>
          )}
        </div>

        <div className="mt-2">
          <AvailabilityBadge status={product.availability} />
        </div>

        <div className="mt-auto flex gap-2 pt-4">
          <button
            onClick={() => addToCart(product)}
            disabled={outOfStock}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-3 sm:px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:bg-mist disabled:text-body"
          >
            <ShoppingBag className="hidden h-4 w-4 sm:block" />
            <span className="whitespace-nowrap sm:hidden">Add</span>
            <span className="hidden whitespace-nowrap sm:inline">Add to cart</span>
          </button>
          <Link
            href={`/product/${product.slug}`}
            className="flex items-center justify-center rounded-full border border-mist px-3.5 text-ink transition-colors hover:border-ink"
            aria-label={`View details for ${product.name}`}
          >
            <Eye className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
