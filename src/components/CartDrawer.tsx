"use client";

import { useEffect } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { products } from "@/data/products";
import { formatNaira } from "@/lib/format";
import { ProductImage } from "./ProductImage";

export function CartDrawer() {
  const { cartOpen, setCartOpen, lines, setQuantity, removeFromCart, itemCount } = useShop();

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [cartOpen, setCartOpen]);

  const items = lines
    .map((l) => ({ line: l, product: products.find((p) => p.id === l.productId) }))
    .filter((i): i is { line: typeof i.line; product: NonNullable<typeof i.product> } => !!i.product);
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.line.quantity, 0);

  return (
    <div className={`fixed inset-0 z-50 ${cartOpen ? "" : "pointer-events-none"}`} aria-hidden={!cartOpen}>
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${cartOpen ? "opacity-100" : "opacity-0"}`}
        onClick={() => setCartOpen(false)}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${cartOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-mist px-5 py-4">
          <h2 className="text-lg font-bold">Your cart ({itemCount})</h2>
          <button onClick={() => setCartOpen(false)} className="rounded-full p-2 hover:bg-mist" aria-label="Close cart">
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-canvas">
              <ShoppingBag className="h-7 w-7 text-body" />
            </span>
            <p className="font-bold text-ink">Your cart is empty</p>
            <p className="text-sm text-body">Add a phone or accessory and it will show up here.</p>
            <button onClick={() => setCartOpen(false)} className="mt-2 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-white hover:bg-accent">
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-mist overflow-y-auto px-5">
              {items.map(({ line, product }) => (
                <li key={product.id} className="flex gap-4 py-4">
                  <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-canvas">
                    <ProductImage product={product} className="h-full [&>div]:h-[80%] [&_span]:h-14 [&_span]:w-14 [&_svg.lucide]:h-6 [&_svg.lucide]:w-6" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">{product.brand}</p>
                    <p className="truncate font-bold text-ink">{product.name}</p>
                    <p className="text-sm font-semibold text-ink">{formatNaira(product.price)}</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-full border border-mist">
                        <button className="p-1.5 hover:text-accent" aria-label="Decrease quantity" onClick={() => setQuantity(product.id, line.quantity - 1)}>
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold" aria-live="polite">{line.quantity}</span>
                        <button className="p-1.5 hover:text-accent" aria-label="Increase quantity" onClick={() => setQuantity(product.id, line.quantity + 1)}>
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <button className="rounded-full p-2 text-body hover:text-accent" aria-label={`Remove ${product.name}`} onClick={() => removeFromCart(product.id)}>
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-mist px-5 py-5">
              <div className="flex items-center justify-between text-base">
                <span className="font-semibold text-body">Subtotal</span>
                <span className="text-xl font-extrabold text-ink">{formatNaira(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-body">Delivery and final totals are confirmed at checkout.</p>
              <button
                disabled
                className="mt-4 w-full cursor-not-allowed rounded-full bg-ink/90 px-6 py-3.5 text-sm font-semibold text-white opacity-60"
              >
                Checkout (coming soon)
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
