"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  slug: string;
  size: string;
  qty: number;
}

interface CartState {
  items: CartItem[];
  add: (slug: string, size: string) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  remove: (slug: string, size: string) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (slug, size) =>
        set((state) => {
          const existing = state.items.find((item) => item.slug === slug && item.size === size);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.slug === slug && item.size === size ? { ...item, qty: item.qty + 1 } : item,
              ),
            };
          }
          return { items: [...state.items, { slug, size, qty: 1 }] };
        }),
      setQty: (slug, size, qty) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.slug === slug && item.size === size ? { ...item, qty: Math.max(1, qty) } : item,
          ),
        })),
      remove: (slug, size) =>
        set((state) => ({ items: state.items.filter((item) => !(item.slug === slug && item.size === size)) })),
      clear: () => set({ items: [] }),
    }),
    { name: "eliteverse-cart" },
  ),
);
