// components/CheckoutPage.tsx
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Truck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCart } from "@/stores/useCart";
import Footer from "@/components/footer";
import { useAuth } from "@clerk/nextjs";
import { toast } from "sonner"

export interface User {
  email: string;
  name?: string;
  picture?: string;
  phone?: string;
  shippingAddress?: {
    line1?: string;
    line2?: string;
    landmark?: string;
    city?: string;
    state?: string;
    pin?: string;
  };
}

export default function CheckoutPage() {
  const items = useCart((s) => s.items);
  const getTotal = useCart((s) => s.getTotal);
  const clear = useCart((s) => s.clear);

  const [showCodCheckout, setShowCodCheckout] = useState(false);
  const [userInfo, setUserInfo] = useState<User | null>(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);

  const router = useRouter();
  const { getToken, isSignedIn } = useAuth();

  /* ---------------- normalize cart items ---------------- */
  const normalize = (raw: any) => {
    const id = raw.id ?? raw._id ?? String(raw.productId ?? "");
    const qty = raw.qty ?? raw.quantity ?? raw.count ?? 1;
    return {
      id,
      name: raw.name ?? raw.title ?? "Unknown",
      price: Number(raw.price ?? 0),
      qty: Number(qty),
      picture: raw.picture ?? raw.image ?? "/fallback.png",
    };
  };

  const normalizedItems = (items ?? []).map(normalize);

  const total =
    typeof getTotal === "function"
      ? getTotal()
      : normalizedItems.reduce((s, it) => s + it.price * it.qty, 0);

  /* ---------------- normalize user ---------------- */
  const normalizeUser = (raw: any): User => {
    if (!raw) return { email: "" };

    const ship = raw.shippingAddress ?? raw.address ?? {};

    return {
      email: raw.email ?? raw?.primaryEmailAddress?.emailAddress ?? "",
      name: raw.name ?? "",
      picture: raw.picture ?? raw.imageUrl ?? "",
      phone: raw.phone ?? "",
      shippingAddress: {
        line1: ship.line1 ?? ship.address ?? "",
        line2: ship.line2 ?? "",
        landmark: ship.landmark ?? "",
        city: ship.city ?? "",
        state: ship.state ?? "",
        pin: ship.pin ?? ship.postalCode ?? "",
      },
    };
  };

  const loadRazorpay = () =>
    new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      document.body.appendChild(script);
    });

  /* ---------------- load user from localStorage ---------------- */
  useEffect(() => {
    try {
      const saved = localStorage.getItem("userInfo");
      if (saved) {
        setUserInfo(normalizeUser(JSON.parse(saved)));
      }
    } catch (err) {
      console.error("userInfo parse error", err);
    }
  }, []);

  /* ---------------- COD confirm ---------------- */
  const confirmCashOnDelivery = async () => {
    try {
      setIsPlacingOrder(true);
      setOrderError(null);

      const token = await getToken();
      if (!token) throw new Error("Authentication failed");

      if (!userInfo?.shippingAddress?.line1) {
        throw new Error("Shipping address is incomplete");
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/orders/cod`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
          },
          credentials: "include",
          body: JSON.stringify({
            user: userInfo,
            items: normalizedItems,
            shippingAddress: userInfo.shippingAddress,
          }),
        }
      );

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err?.message || "Order failed");
      }
      toast.success("Order has been created.")
      clear()
      router.push("/orders");
    } catch (err: any) {
      console.error(err);
      toast.error("Order request has failed please try again")
      setOrderError(err.message || "Something went wrong");
    } finally {
      setIsPlacingOrder(false);
    }
  };

  /* ---------------- razorpay payment ---------------- */
  const payNow = async () => {
    try {
      await loadRazorpay();

      setIsPlacingOrder(true);
      setOrderError(null);

      const token = await getToken();
      if (!token) throw new Error("Authentication failed");

      if (!userInfo?.shippingAddress?.line1) {
        throw new Error("Shipping address is incomplete");
      }

      // create order
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/razorpay/create-order`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
          },
          credentials: "include",
          body: JSON.stringify({
            user: userInfo,
            items: normalizedItems,
            shippingAddress: userInfo.shippingAddress,
          }),
        }
      );


      const order = await res.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: "INR",
        name: "AMS Julora",
        description: "Order Payment",
        order_id: order.id,
        handler: async function (response: any) {
          const token = await getToken();

          // verify payment
          const verify = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/razorpay/verify`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                authorization: `Bearer ${token}`,
              },
              credentials: "include",
              body: JSON.stringify(response),
            }
          );

          const data = await verify.json();

          if (data.success) {
            toast.success("Payment successful 🎉")
            clear()
            router.push("/orders")
          }
          else { toast.error("Payment failed") }
        },
        theme: { color: "#123c56" },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err: any) {
      console.error(err);
      toast.error("Order request has failed please try again")
      setOrderError(err.message || "Something went wrong");
    } finally {
      setIsPlacingOrder(false);
    }
  };

  return (
    <div className="w-full">

      <div className="w-full py-5 bg-[--color-grad-section-from] px-2 flex flex-col gap-6 items-center">
         <h1 className="font-serif text-center text-4xl sm:text-4xl md:text-5xl  capitalize text-[#000000]">
            Checkout
          </h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full max-w-6xl">
         
          {/* CART */}
          <Card className="p-4 max-h-[60vh] overflow-y-auto rounded-2xl bg-white/70">
            {normalizedItems.length === 0 && (
              <p className="text-center text-gray-500">Your cart is empty 🛒</p>
            )}

            <div className="space-y-3">
              {normalizedItems.map((item) => (
                <Card key={item.id} className="p-3">
                  <div className="flex gap-4">
                    <img
                      src={item.picture}
                      alt={item.name}
                      className="w-14 h-14 rounded-md object-cover"
                    />
                    <div className="flex justify-between w-full">
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-gray-500">₹{item.price}</p>
                      </div>
                      <p className="font-medium">Qty: {item.qty}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </Card>

          {/* CHECKOUT */}
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="space-y-6">

              {userInfo && (
                <div className="flex items-center gap-3 border-b pb-3">
                  <img
                    src={userInfo.picture || "/avatar.png"}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-medium">{userInfo.name}</p>
                    <p className="text-sm text-gray-500">{userInfo.email}</p>
                  </div>
                </div>
              )}

              <div>
                <h2 className="flex items-center gap-2 font-bold">
                  <Truck className="w-5 h-5" /> Shipping Info
                </h2>
                <div className="text-sm mt-2 text-gray-700">
                  <p>{userInfo?.shippingAddress?.line1 || "Not set"}</p>
                  <p>{userInfo?.shippingAddress?.line2 || "Not set"}</p>
                  <p>{userInfo?.shippingAddress?.landmark || "Not set"}</p>
                  <p>{userInfo?.shippingAddress?.city || "Not set"}</p>
                  <p>{userInfo?.shippingAddress?.state || "Not set"}</p>
                  <p>{userInfo?.shippingAddress?.pin || "Not set"}</p>
                </div>

                <Button
                  className="mt-3"
                  onClick={() => router.push("/myaccount")}
                >
                  Edit
                </Button>
              </div>

              <Separator />

              <div>
                <h2 className="font-bold">Order Summary</h2>
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>₹{total}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax and Charges</span>
                  <span>₹{(total * 0.05).toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>₹{(total * 1.05).toFixed(2)}</span>
                </div>
              </div>
              {!isSignedIn && (<Button
                onClick={() => { router.push("/myaccount") }}
                className="w-full bg-[#C8A2C8] text-white cursor-pointer hover:bg-[#9F6BA0]"
              >
                SignIn to Checkout !
              </Button>)}
              {isSignedIn && (
                <div className="flex flex-col gap-4">
                  <Button
                    disabled={!userInfo || !normalizedItems.length}
                    onClick={() => {
                      if (!userInfo?.shippingAddress?.line1) {
                        toast.error("Please add a shipping address first.");
                        return;
                      }
                      payNow();
                    }}
                    className="w-full bg-[#C8A2C8] text-white cursor-pointer hover:bg-[#9F6BA0]"
                  >
                    Pay
                  </Button>

                  <Button
                    disabled={!userInfo || !normalizedItems.length}
                    onClick={() => {
                      if (!userInfo?.shippingAddress?.line1) {
                        toast.error("Please add a shipping address first.");
                        return;
                      }
                      setShowCodCheckout(true);
                    }}
                    className="w-full bg-[#C8A2C8] text-white cursor-pointer hover:bg-[#9F6BA0]"
                  >
                    Cash on Delivery
                  </Button>
                </div>
              )}

            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />

      {/* COD MODAL */}
      {showCodCheckout && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <Card className="w-[90vw] max-w-md p-6 space-y-4">
            <h2 className="text-xl font-bold text-center">Cash on Delivery</h2>

            {orderError && (
              <div className="bg-red-100 text-red-700 p-2 rounded text-sm">
                {orderError}
              </div>
            )}

            <div className="text-sm space-y-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{total}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>₹{(total * 0.05).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>COD Charges</span>
                <span>₹100</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>₹{(total * 1.05 + 100).toFixed(2)}</span>
              </div>
            </div>

            <Button
              disabled={isPlacingOrder}
              onClick={confirmCashOnDelivery}
              className="w-full bg-[#C8A2C8] text-white hover:bg-[#9F6BA0]"
            >
              {isPlacingOrder ? "Placing Order..." : "Confirm Order"}
            </Button>

            <Button
              disabled={isPlacingOrder}
              variant="outline"
              onClick={() => setShowCodCheckout(false)}
            >
              Cancel
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
}
