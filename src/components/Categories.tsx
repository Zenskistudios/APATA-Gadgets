"use client";

import { Smartphone, Headphones, Tablet, Laptop } from "lucide-react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { useShop } from "@/context/ShopContext";

export function Categories() {
  const { setCategory, setQuery } = useShop();

  const select = (id: (typeof categories)[number]["id"]) => {
    setQuery("");
    setCategory(id);
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-accent">Browse</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Shop by category</h2>
        </div>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {categories.map((c) => {
          const count = products.filter((p) => p.category === c.id).length;
          const Icon =
            c.id === "accessories" ? Headphones : c.id === "ipad" ? Tablet : c.id === "laptops" ? Laptop : Smartphone;
          return (
            <li key={c.id}>
              <button
                onClick={() => select(c.id)}
                className="group flex h-full w-full flex-col items-start rounded-2xl border border-mist bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:border-ink hover:shadow-md sm:p-5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-canvas text-ink transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="mt-4 text-base font-bold text-ink">{c.label}</span>
                <span className="text-xs text-body">{c.tagline}</span>
                <span className="mt-3 text-xs font-semibold text-accent">
                  {count} item{count === 1 ? "" : "s"} →
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
