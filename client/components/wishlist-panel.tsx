"use client";

import { Heart, X } from "lucide-react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { Card } from "@/components/ui/card";
import { useWishlist } from "@/stores/useWishlist";
import { useCart } from "@/stores/useCart";
import { Product } from "@/types/Products";
import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type WishlistPanelProps = {
  trigger?: React.ReactNode;
};

export default function WishlistPanel({ trigger }: WishlistPanelProps) {
  const items = useWishlist((s) => s.items);
  const toggleWishlist = useWishlist((s) => s.toggleWishlist);
  const count = items.length;
  
  const { addItem } = useCart();

  const addAllToCart = () => {
    if (items.length === 0) {
        toast.error("Your wishlist is empty.");
        return;
    }
    items.forEach(item => {
        addItem({
            id: item._id!,
            name: item.name,
            price: item.price,
            image: item.image,
        });
    });
    toast.success("All wishlist items added to cart!");
  };

  function useMounted() {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    return mounted;
  }

  const mounted = useMounted();

  const defaultTrigger = (
    <div className="relative cursor-pointer text-[#F3EAF7] hover:text-[#EBDCF3]">
      <Heart size={22} strokeWidth={1.5} />
      {mounted && count > 0 && (
        <span className="absolute -top-2 -right-2 rounded-full min-w-[20px] h-[20px] px-1 text-xs leading-[20px] text-white text-center bg-[#9F6BA0]">
          {count}
        </span>
      )}
    </div>
  );

  return (
    <Sheet>
      <SheetTrigger asChild>
        {trigger || defaultTrigger}
      </SheetTrigger>

      <SheetContent className="bg-[#F6F0FA] text-[#3B2F2F] flex flex-col p-0 shadow-2xl shadow-[#C8A2C8]/20">
        <SheetHeader className="p-6">
          <SheetTitle className="text-2xl font-serif">Your Wishlist</SheetTitle>
        </SheetHeader>
        <Separator className="bg-[#C8A2C8]/30" />

        {items.length > 0 ? (
          <div className="flex-1 overflow-y-auto px-6 py-4">
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <Card
                  key={item._id}
                  className="p-4 bg-white rounded-lg shadow-sm flex items-center gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    width={72}
                    height={72}
                    className="rounded-md object-cover"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-base font-semibold line-clamp-2">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          ₹{item.price.toLocaleString()}
                        </p>
                      </div>
                      <button onClick={() => toggleWishlist(item)} className="text-gray-400 hover:text-red-500 transition-colors">
                        <X size={18} />
                      </button>
                    </div>
                    <Link href={`/products/${item._id}`} className="text-sm font-medium text-[#9F6BA0] mt-2">View Product</Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <Heart size={48} className="text-[#C8A2C8] mb-4" />
            <h3 className="text-xl font-serif mb-2">Your wishlist is empty</h3>
            <p className="text-sm text-gray-500 mb-6 max-w-xs">
              Add your favourite items to your wishlist to keep track of them.
            </p>
            <SheetClose asChild>
              <Button
                className="bg-gradient-to-r from-[#C8A2C8] to-[#9F6BA0] text-white rounded-full px-8 py-3"
              >
                Continue Shopping
              </Button>
            </SheetClose>
          </div>
        )}

        {items.length > 0 && (
          <>
            <Separator className="bg-[#C8A2C8]/30" />
            <SheetFooter className="p-6 bg-white/50">
              <SheetClose
                onClick={addAllToCart}
                className="w-full text-center bg-gradient-to-r from-[#C8A2C8] to-[#9F6BA0] hover:opacity-90 p-3 text-white rounded-full cursor-pointer transition-opacity"
              >
                Add All to Cart
              </SheetClose>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
