"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useShop } from "@/context/ShopContext";

const links = [
  { label: "Home", href: "/", category: null },
  { label: "Smartphones", href: "/#products", category: "all" as const },
  { label: "Accessories", href: "/#products", category: "accessories" as const },
  { label: "Deals", href: "/#deals", category: null },
  { label: "Contact", href: "/#contact", category: null },
];

export function Navbar() {
  const { itemCount, setCartOpen, query, setQuery, setCategory } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const goToProducts = () => {
    if (pathname !== "/") router.push("/#products");
    else document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCategory("all");
    goToProducts();
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-mist bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <button
          className="-ml-2 rounded-full p-2 text-ink hover:bg-mist lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <Link href="/" aria-label="APATA Gadgets home" className="shrink-0">
          <Image
            src="/images/apata-gadgets-logo.jpeg"
            alt="APATA Gadgets"
            width={554}
            height={251}
            priority
            className="h-10 w-auto sm:h-11 lg:h-12"
          />
        </Link>

        <nav aria-label="Primary" className="ml-6 hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => l.category && setCategory(l.category)}
              className="rounded-full px-4 py-2 text-sm font-semibold text-ink/80 transition-colors hover:bg-mist hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <form
            onSubmit={onSearchSubmit}
            role="search"
            className="hidden items-center rounded-full border border-mist bg-canvas px-3 transition-colors focus-within:border-ink md:flex"
          >
            <Search className="h-4 w-4 text-body" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search phones & accessories"
              aria-label="Search products"
              className="w-48 bg-transparent px-2 py-2 text-sm outline-none placeholder:text-body/60 lg:w-64"
            />
          </form>

          <button
            className="rounded-full p-2.5 text-ink hover:bg-mist md:hidden"
            aria-label="Search"
            onClick={() => setSearchOpen((v) => !v)}
          >
            <Search className="h-5 w-5" />
          </button>

          <button
            onClick={() => setCartOpen(true)}
            className="relative rounded-full p-2.5 text-ink transition-colors hover:bg-mist"
            aria-label={`Open cart, ${itemCount} item${itemCount === 1 ? "" : "s"}`}
          >
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {searchOpen && (
        <form onSubmit={onSearchSubmit} role="search" className="border-t border-mist px-4 py-3 md:hidden">
          <div className="flex items-center rounded-full border border-mist bg-canvas px-3">
            <Search className="h-4 w-4 text-body" aria-hidden />
            <input
              autoFocus
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search phones & accessories"
              aria-label="Search products"
              className="w-full bg-transparent px-2 py-2.5 text-sm outline-none"
            />
          </div>
        </form>
      )}

      {menuOpen && (
        <nav aria-label="Mobile" className="border-t border-mist bg-white px-4 pb-4 lg:hidden">
          <ul className="divide-y divide-mist">
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  onClick={() => {
                    if (l.category) setCategory(l.category);
                    setMenuOpen(false);
                  }}
                  className="block py-3.5 text-base font-semibold text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
