"use client";

import { SearchX } from "lucide-react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { useShop, type CategoryFilter } from "@/context/ShopContext";
import { ProductCard } from "./ProductCard";

const filters: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All" },
  ...categories.map((c) => ({ id: c.id, label: c.label.replace("Apple ", "") })),
];

export function ProductGrid() {
  const { category, setCategory, query, setQuery } = useShop();

  const q = query.trim().toLowerCase();
  const visible = products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (!q || `${p.name} ${p.brand}`.toLowerCase().includes(q)),
  );

  return (
    <section id="products" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-wider text-accent">Featured</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Featured products</h2>
        <p className="mt-3 max-w-2xl rounded-xl bg-canvas px-4 py-3 text-sm text-body ring-1 ring-black/5">
          <strong className="text-ink">Demonstration data.</strong> Products, prices and availability shown here are
          samples for preview only and will be replaced with the store&apos;s real catalogue.
        </p>

        <div className="-mx-4 mt-6 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Filter by brand">
          <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {filters.map((f) => {
              const active = category === f.id;
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(f.id)}
                  className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-mist bg-white text-ink hover:border-ink"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {q && (
          <p className="mt-4 text-sm text-body">
            {visible.length} result{visible.length === 1 ? "" : "s"} for &ldquo;{query}&rdquo;{" "}
            <button onClick={() => setQuery("")} className="font-semibold text-accent underline underline-offset-2">
              Clear
            </button>
          </p>
        )}

        {visible.length === 0 ? (
          <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-mist bg-canvas px-6 py-16 text-center">
            <SearchX className="h-8 w-8 text-body" />
            <p className="mt-3 font-bold text-ink">No products found</p>
            <p className="mt-1 text-sm text-body">Try a different search or brand.</p>
            <button
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
              className="mt-5 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-white hover:bg-accent"
            >
              Show all products
            </button>
          </div>
        ) : (
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {visible.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
