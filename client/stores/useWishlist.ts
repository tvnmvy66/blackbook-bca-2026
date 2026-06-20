import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";
import { Product } from "@/types/Products";

type WishlistState = {
  items: Product[];
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  clear: () => void;
};

export const useWishlist = create<WishlistState>()(
  devtools(
    persist(
      (set, get) => ({
        items: [],

        toggleWishlist: (product) => {
          const exists = get().items.find((i) => i._id === product._id);

          if (exists) {
            set((state) => ({
              items: state.items.filter((i) => i._id !== product._id),
            }));
          } else {
            set((state) => ({
              items: [...state.items, product],
            }));
          }
        },

        isWishlisted: (productId) => {
          return get().items.some((i) => i._id === productId);
        },

        clear: () => set({ items: [] }),
      }),
      {
        name: "wishlist-storage",
        version: 1,
      }
    )
  )
);
