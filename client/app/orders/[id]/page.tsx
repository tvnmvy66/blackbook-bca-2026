"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle, Truck, XCircle } from "lucide-react";
import { useAuth } from "@clerk/nextjs";

import Footer from "@/components/footer";
import { toast } from "sonner";
/* ---------- TYPES ---------- */

interface OrderItem {
  _id: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  total: number;
}

interface Order {
  _id: string;
  user: {
    name: string;
    email: string;
    phone: string;
  };
  items: OrderItem[];
  shippingAddress?: {
    line1?: string;
    line2?: string;
    landmark?: string;
    city?: string;
    state?: string;
    pin?: string;
  };
  paymentMethod: "COD" | "Prepaid";
  paymentStatus: "pending" | "paid";
  orderStatus:
  | "placed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "returned";
  totalAmount: number;
  trackingId?: string;
  delivered: boolean;
  deliveredAt?: string;
  createdAt: string;
}

/* ---------- COMPONENT ---------- */

export default function OrderDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { getToken } = useAuth();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /* ---------- FETCH ---------- */
  useEffect(() => {
    if (!id) return;

    const fetchOrder = async () => {
      try {
        const token = await getToken();

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/orders/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) throw new Error("Order not found");

        const data = await res.json();
        toast.success("Order fetched success.")
        setOrder(data);
      } catch (err: any) {
        toast.error("Order fetched failed.")
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  /* ---------- LOADING ---------- */
  if (loading) {
    return (
      <div className="bg-[--color-grad-section-from] w-full">
        
        <p className="min-h-screen flex items-center justify-center animate-pulse text-gray-500">Loading order details…</p>
        <Footer />
      </div>
    );
  }

  /* ---------- ERROR ---------- */
  if (error || !order) {
    return (
      <div className="bg-[--color-grad-section-from] w-full">
        
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 ">
          <XCircle size={48} className="text-red-500" />
          <p className="font-semibold">{error || "Order not found"}</p>
          <button
            onClick={() => router.push("/orders")}
            className="px-4 py-2 rounded-lg bg-[#C8A2C8] text-white hover:bg-[#9F6BA0]"
          >
            Back to Orders
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  /* ---------- MAIN ---------- */
  const address = order.shippingAddress;
  const itemsTotal = order!.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  return (
    <div className="min-h-screen bg-[--color-grad-section-from] text-black w-full">
      

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-gray-600"
        >
          <ArrowLeft size={16} /> Back
        </button>

        {/* Header */}
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold">
              Order #{order._id.slice(-6)}
            </h1>
            <span className="capitalize text-sm font-semibold">
              {order.orderStatus}
            </span>
          </div>

          <p className="text-sm text-gray-500 mt-1">
            Placed on{" "}
            {new Date(order.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>

        {/* Items */}
        <div className="bg-white rounded-xl p-5 shadow-sm space-y-4">
          <h2 className="font-semibold">Items</h2>

          {order.items.map((item) => (
            <div
              key={item._id}
              className="flex gap-4 border-b last:border-none pb-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-md object-cover border"
              />

              <div className="flex-1">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">
                  ₹{item.price} × {item.quantity}
                </p>
              </div>

              <p className="font-semibold">₹{item.total}</p>
            </div>
          ))}
        </div>

        {/* Shipping */}
        {address && (
          <div className="bg-white rounded-xl p-5 shadow-sm space-y-1">
            <h2 className="font-semibold">Shipping Address</h2>
            <p className="text-sm text-gray-600">
              {[address.line1, address.line2].filter(Boolean).join(", ")}
            </p>
            <p className="text-sm text-gray-600">
              {[address.landmark, address.city].filter(Boolean).join(", ")}
            </p>
            <p className="text-sm text-gray-600">
              {[address.state, address.pin].filter(Boolean).join(" - ")}
            </p>
          </div>
        )}

        {/* Payment */}
        <div className="bg-white rounded-xl p-5 shadow-sm space-y-2">
          <h2 className="font-semibold">Payment</h2>

          <p className="text-sm">
            Method: <b>{order.paymentMethod}</b>
          </p>

          <p className="text-sm flex items-center gap-2">
            Status:
            {order.paymentStatus === "paid" ? (
              <span className="text-green-600 flex items-center gap-1">
                <CheckCircle size={16} /> Paid
              </span>
            ) : (
              <span className="text-yellow-600 flex items-center gap-1">
                <Truck size={16} /> Pending
              </span>
            )}
          </p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm space-y-2">
          <h2 className="font-semibold">Tracking</h2>

          <p className="text-sm">
            Tracking Id: <b>{order.trackingId || "not assigned yet"}</b>
          </p>
        </div>

        {/* Total */}
        <div className="bg-white rounded-xl p-5 shadow-sm flex flex-col">
          <div className="flex justify-between">
            <span className="">Items Total</span>
            <span className="text-md ">₹{itemsTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="">Taxes and charges</span>
            <span className="text-md ">₹{(order.totalAmount - itemsTotal).toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Total Amount</span>
            <span className="text-xl font-bold">₹{order.totalAmount}</span>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
