"use client"

import type { Order } from "@/types/order"
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export function OrderDetailsModal({
  order,
  onClose,
}: {
  order: Order
  onClose: () => void
}) {
  if (!order) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-3 sm:p-6">
      <Card className="relative w-full max-w-6xl h-[90vh] flex flex-col overflow-hidden rounded-2xl shadow-2xl">

        {/* ❌ Close Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute right-3 top-3 z-20"
        >
          <X className="h-5 w-5" />
        </Button>

        {/* 🧠 Header (Sticky) */}
        <CardHeader className="sticky top-0 z-10 bg-background border-b">
          <CardTitle className="flex items-center justify-between gap-3">
            <span className="text-lg sm:text-xl font-semibold">
              Order Details
            </span>
            <Badge variant="outline" className="capitalize">
              {order.orderStatus}
            </Badge>
          </CardTitle>
        </CardHeader>

        {/* 📜 Scrollable Content */}
        <CardContent className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">

            {/* LEFT — Items */}
            <section className="space-y-3 md:col-span-1">
              <h3 className="font-semibold text-base">Items</h3>

              <div className="space-y-3">
                {order.items.map((item) => (
                  <div
                    key={item._id}
                    className="rounded-xl border p-3 bg-muted/40"
                  >
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Qty: {item.quantity}
                    </p>
                    <div className="flex justify-between text-sm mt-1">
                      <span>₹{item.price}</span>
                      <span className="font-semibold">
                        ₹{item.total}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* RIGHT — Details */}
            <section className="space-y-6 md:col-span-2">

              {/* Order Meta */}
              <section className="space-y-1">
                <p><strong>Order ID:</strong> {order._id}</p>
                <p>
                  <strong>Placed On:</strong>{" "}
                  {new Date(order.createdAt).toLocaleString("en-IN")}
                </p>
              </section>

              <Separator />

              {/* Customer */}
              <section>
                <h3 className="font-semibold mb-1">Customer</h3>
                <p>{order.user.name}</p>
                <p>{order.user.email}</p>
                <p>{order.user.phone}</p>
              </section>

              <Separator />

              {/* Shipping */}
              <section>
                <h3 className="font-semibold mb-1">Shipping Address</h3>
                <p>{order.shippingAddress.line1}</p>
                <p>{order.shippingAddress.line2}</p>
                {order.shippingAddress.landmark && (
                  <p className="text-muted-foreground">
                    Landmark: {order.shippingAddress.landmark}
                  </p>
                )}
                <p>
                  {order.shippingAddress.city},{" "}
                  {order.shippingAddress.state} –{" "}
                  {order.shippingAddress.pin}
                </p>
              </section>

              <Separator />

              {/* Payment */}
              <section className="space-y-1">
                <h3 className="font-semibold mb-1">Payment</h3>
                <p><strong>Method :</strong> {order.paymentMethod}</p>
                <p>
                  <strong>Status :</strong>{" "}
                  <span className="capitalize">
                    {order.paymentStatus}
                  </span>
                </p>

                {order.order_id && (
                  <p className="text-xs text-muted-foreground">
                    Order ID: {order.order_id}
                  </p>
                )}

                {order.payment_id && (
                  <p className="text-xs text-muted-foreground">
                    Payment ID: {order.payment_id}
                  </p>
                )}
              </section>

              <Separator />
              {/* Payment */}
              <section className="space-y-1">
                <h3 className="font-semibold mb-1">Tracking</h3>

                <p className="text-xs text-muted-foreground">
                  Tracking ID: {order.trackingId || "not available yet"}
                </p>
              </section>
              <Separator />

              {/* Total */}
              <section className="flex justify-between text-base font-semibold">
                <span>Total Amount</span>
                <span>
                  ₹{order.totalAmount.toLocaleString("en-IN")}
                </span>
              </section>

            </section>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
