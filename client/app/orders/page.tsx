"use client";

import { useEffect, useState } from "react";
import Footer from "@/components/footer";
import { CheckCircle, ChevronRight, RefreshCw, PackageX } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { toast } from "sonner";

interface OrderItem {
  _id: string;
  image: string;
}

interface Order {
  _id: string;
  items: OrderItem[];
  orderStatus: string;
  totalAmount: number;
  createdAt: string;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { isSignedIn, getToken } = useAuth();

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = await getToken();

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/orders`, {
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
      }
      );

      if (!res.ok) {
        throw new Error("Failed to fetch orders");
      }
      const data = await res.json();
      toast.success("Orders fetched success.")
      setOrders(data);
    } catch (err: any) {
      toast.error("Orders fetched failed.")
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  /* -------------------- LOADER -------------------- */
  if (loading) {
    return (
      <div className="min-h-screen bg-[--color-grad-section-from] text-black w-full">
        
        <div className="text-2xl font-bold my-10 flex justify-center">
          Your Orders
        </div>
        <div className="max-w-4xl mx-auto px-4 py-10 space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-4 shadow-sm animate-pulse"
            >
              <div className="h-4 w-40 bg-gray-200 rounded mb-3" />
              <div className="h-3 w-64 bg-gray-200 rounded mb-4" />
              <div className="flex gap-2">
                {[1, 2, 3].map((j) => (
                  <div
                    key={j}
                    className="w-12 h-12 bg-gray-200 rounded-md"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        <Footer />
      </div>
    );
  }

  /* -------------------- ERROR -------------------- */
  if (error) {
    return (
      <div className="min-h-screen bg-[--color-grad-section-from] text-black flex flex-col w-full">
        
        <div className="text-2xl font-bold my-10 flex justify-center">
          Your Orders
        </div>
        {!isSignedIn && (
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <p className="text-red-600 font-semibold">Log In to View Orders !</p>
            <button
              onClick={fetchOrders}
              className="flex items-center gap-2 px-4 py-2 bg-[#C8A2C8] text-white rounded-lg hover:bg-[#9F6BA0]"
            >
              Log In
            </button>
          </div>
        )}
        {isSignedIn && (
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <p className="text-red-600 font-semibold">{error}</p>
            <button
              onClick={fetchOrders}
              className="flex items-center gap-2 px-4 py-2 bg-[#C8A2C8] text-white rounded-lg hover:bg-[#9F6BA0]"
            >
              <RefreshCw size={16} />
              Retry
            </button>
          </div>
        )}
        <Footer />
      </div>
    );
  }

  /* -------------------- EMPTY -------------------- */
  if (!orders.length) {
    return (
      <div className="min-h-screen bg-[--color-grad-section-from] text-black flex flex-col w-full">
        
        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-gray-600">
          <PackageX size={48} />
          <p className="font-semibold">No orders yet</p>
          <p className="text-sm">Go buy something. You deserve it.</p>
        </div>
        <Footer />
      </div>
    );
  }

  /* -------------------- MAIN -------------------- */
  return (
    <div className="h-auto bg-[--color-grad-section-from] text-black w-full">
      

      <div className="text-2xl font-bold my-10 flex justify-center">
        Your Orders
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-4 mb-16">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white/50 rounded-xl p-4 shadow-sm flex items-start gap-4 cursor-pointer hover:shadow-md transition"
            onClick={() => router.push(`/orders/${order._id}`)}
          >
            {/* Left */}
            <div className="flex-1">
              <div className="flex items-center gap-2 font-semibold capitalize">
                <span>Order {order.orderStatus}</span>
                {order.orderStatus === "delivered" && (
                  <CheckCircle className="text-green-600" size={16} />
                )}
              </div>

              <p className="text-sm text-gray-500">
                Placed at{" "}
                {new Date(order.createdAt).toLocaleString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>

              <div className="flex gap-2 mt-3">
                {order.items.slice(0, 4).map((item) => (
                  <img
                    key={item._id}
                    src={item.image}
                    className="w-12 h-12 rounded-md border object-cover"
                    alt="product"
                  />
                ))}
                {order.items.length > 4 && (
                  <div className="w-12 h-12 rounded-md bg-gray-100 flex items-center justify-center text-xs text-gray-600">
                    +{order.items.length - 4}
                  </div>
                )}
              </div>
            </div>

            {/* Right */}
            <div className="flex flex-col items-end justify-between">
              <div className="font-bold text-lg">₹{order.totalAmount}</div>
              <ChevronRight className="text-gray-400" />
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}
