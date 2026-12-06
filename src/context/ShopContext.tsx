"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { BrandId, Product } from "@/data/types";

export type CategoryFilter = BrandId | "all";

interface CartLine {
  productId: string;
  quantity: number;
}

interface ShopState {
  lines: CartLine[];
  itemCount: number;
  addToCart: (product: Product, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  query: string;
  setQuery: (q: string) => void;
  category: CategoryFilter;
  setCategory: (c: CategoryFilter) => void;
}

const ShopContext = createContext<ShopState | null>(null);
const STORAGE_KEY = "apata-cart-v1";

export function ShopProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");

  // Restore the cart from this browser (prototype only: no account or database).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe restore
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* storage unavailable: start with an empty cart */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines, hydrated]);

  const addToCart = useCallback((product: Product, quantity = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.productId === product.id);
      if (existing) {
        return prev.map((l) =>
          l.productId === product.id
            ? { ...l, quantity: Math.min(l.quantity + quantity, 10) }
            : l,
        );
      }
      return [...prev, { productId: product.id, quantity }];
    });
    setCartOpen(true);
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    setLines((prev) =>
      quantity <= 0
        ? prev.filter((l) => l.productId !== productId)
        : prev.map((l) =>
            l.productId === productId
              ? { ...l, quantity: Math.min(quantity, 10) }
              : l,
          ),
    );
  }, []);

  const removeFromCart = useCallback(
    (productId: string) =>
      setLines((prev) => prev.filter((l) => l.productId !== productId)),
    [],
  );
  const clearCart = useCallback(() => setLines([]), []);

  const value = useMemo<ShopState>(
    () => ({
      lines,
      itemCount: lines.reduce((n, l) => n + l.quantity, 0),
      addToCart,
      setQuantity,
      removeFromCart,
      clearCart,
      cartOpen,
      setCartOpen,
      query,
      setQuery,
      category,
      setCategory,
    }),
    [lines, addToCart, setQuantity, removeFromCart, clearCart, cartOpen, query, category],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within ShopProvider");
  return ctx;
}
