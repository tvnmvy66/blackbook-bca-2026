// stores/useCart.ts
import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
};

type AddItemInput = Omit<CartItem, "qty">;

type CartState = {
  items: CartItem[];
  addItem: (item: AddItemInput, qty?: number) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clear: () => void;
  getTotal: () => number;
  getCount: () => number;
};

export const useCart = create<CartState>()(
  devtools(
    persist(
      (set, get) => ({
        items: [],

        addItem: (item, qty = 1) => {
          if (qty <= 0) return;

          set((state) => {
            const exists = state.items.find((i) => i.id === item.id);

            if (exists) {
              return {
                items: state.items.map((i) =>
                  i.id === item.id
                    ? { ...i, qty: i.qty + qty }
                    : i
                ),
              };
            }

            return {
              items: [...state.items, { ...item, qty }],
            };
          });
        },

        updateQty: (id, qty) => {
          set((state) => {
            if (qty <= 0) {
              return {
                items: state.items.filter((i) => i.id !== id),
              };
            }

            return {
              items: state.items.map((i) =>
                i.id === id ? { ...i, qty } : i
              ),
            };
          });
        },

        removeItem: (id) =>
          set((state) => ({
            items: state.items.filter((i) => i.id !== id),
          })),

        clear: () => set({ items: [] }),

        getTotal: () =>
          get().items.reduce(
            (sum, { price, qty }) => sum + price * qty,
            0
          ),

        getCount: () =>
          get().items.reduce((sum, { qty }) => sum + qty, 0),
      }),
      {
        name: "cart-storage",
        version: 1,
      }
    )
  )
);
