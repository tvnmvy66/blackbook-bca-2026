"use client";

import { ShoppingBag, Minus, Plus, X } from "lucide-react";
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
import { useCart } from "@/stores/useCart";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
  image: string;
};

type CartSystemProps = {
  trigger?: React.ReactNode;
};

export default function CartSystem({ trigger }: CartSystemProps) {
  const router = useRouter();

  const items = useCart((s) => s.items) as CartItem[];
  const addItem = useCart((s) => s.addItem);
  const updateQty = useCart((s) => s.updateQty);
  const removeItem = useCart((s) => s.removeItem);
  const getTotal = useCart((s) => s.getTotal);
  const getCount = useCart((s) => s.getCount);

  const total = getTotal();
  const count = getCount();

  const decrease = (item: CartItem) => {
    if (item.qty <= 1) removeItem(item.id);
    else updateQty(item.id, item.qty - 1);
  };

  const increase = (item: CartItem) => {
    addItem(
      {
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
      },
      1
    );
  };

  const checkout = () => {
    if (!items.length) {
      toast.error("Your Cart is empty.");
      return;
    }
    router.push("/checkout");
  };

  function useMounted() {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    return mounted;
  }

  const mounted = useMounted();

  const defaultTrigger = (
    <div className="relative cursor-pointer text-[#F3EAF7] hover:text-[#EBDCF3]">
      <ShoppingBag size={22} strokeWidth={1.5} />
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
          <SheetTitle className="text-2xl font-serif">Your Cart</SheetTitle>
        </SheetHeader>
        <Separator className="bg-[#C8A2C8]/30" />

        {items.length > 0 ? (
          <div className="flex-1 overflow-y-auto px-6 py-4">
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <Card
                  key={item.id}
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
                      <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                        <X size={18} />
                      </button>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() => decrease(item)}
                        className="w-7 h-7 flex items-center justify-center bg-[#C8A2C8]/20 hover:bg-[#C8A2C8]/40 rounded-full transition-colors"
                        aria-label={`Decrease ${item.name}`}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="min-w-5 text-center font-medium">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => increase(item)}
                        className="w-7 h-7 flex items-center justify-center bg-[#C8A2C8]/20 hover:bg-[#C8A2C8]/40 rounded-full transition-colors"
                        aria-label={`Increase ${item.name}`}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <ShoppingBag size={48} className="text-[#C8A2C8] mb-4" />
            <h3 className="text-xl font-serif mb-2">Your cart is empty</h3>
            <p className="text-sm text-gray-500 mb-6 max-w-xs">
              Looks like you haven't added anything to your cart yet.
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
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold">Subtotal</span>
                <span className="text-xl font-bold">
                  ₹{total.toLocaleString()}
                </span>
              </div>
              <SheetClose
                onClick={checkout}
                className="w-full text-center bg-gradient-to-r from-[#C8A2C8] to-[#9F6BA0] hover:opacity-90 p-3 text-white rounded-full cursor-pointer transition-opacity"
              >
                Proceed to Checkout
              </SheetClose>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
