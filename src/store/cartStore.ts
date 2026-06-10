import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartLine {
  id: string;
  name: string;
  price: number;
  qty: number;
}

interface CartState {
  lines: CartLine[];
  tableNumber: string;
  add: (item: { id: string; name: string; price: number }) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  setTableNumber: (n: string) => void;
  clear: () => void;
  count: () => number;
  total: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      tableNumber: "",
      add: (item) =>
        set((s) => {
          const existing = s.lines.find((l) => l.id === item.id);
          if (existing) {
            return { lines: s.lines.map((l) => (l.id === item.id ? { ...l, qty: l.qty + 1 } : l)) };
          }
          return { lines: [...s.lines, { ...item, qty: 1 }] };
        }),
      remove: (id) => set((s) => ({ lines: s.lines.filter((l) => l.id !== id) })),
      setQty: (id, qty) =>
        set((s) => ({
          lines: qty <= 0 ? s.lines.filter((l) => l.id !== id) : s.lines.map((l) => (l.id === id ? { ...l, qty } : l)),
        })),
      setTableNumber: (n) => set({ tableNumber: n }),
      clear: () => set({ lines: [] }),
      count: () => get().lines.reduce((a, l) => a + l.qty, 0),
      total: () => get().lines.reduce((a, l) => a + l.qty * l.price, 0),
    }),
    { name: "bamboo_cart" },
  ),
);