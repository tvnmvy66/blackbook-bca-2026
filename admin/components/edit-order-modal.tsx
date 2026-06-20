"use client"

import { useEffect, useState } from "react"
import type { Order } from "@/types/order"

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"

type Props = {
    open: boolean
    order: Order
    onClose: () => void
    onSave: (update: Partial<Order>) => void
}

export function EditOrderModal({ open, order, onClose, onSave }: Props) {
    const [orderStatus, setOrderStatus] =
        useState<Order["orderStatus"]>(order.orderStatus)

    const [paymentStatus, setPaymentStatus] =
        useState<Order["paymentStatus"]>(order.paymentStatus)

    const [delivered, setDelivered] = useState(order.delivered)
    const [deliveredAt, setDeliveredAt] = useState<Date | null>(
        order.deliveredAt ? new Date(order.deliveredAt) : null
    )

    const [trackingId, setTrackingId] = useState(order.trackingId || "")

    // 🔁 Reset when order changes
    useEffect(() => {
        setOrderStatus(order.orderStatus)
        setPaymentStatus(order.paymentStatus)
        setDelivered(order.delivered)
        setDeliveredAt(order.deliveredAt ? new Date(order.deliveredAt) : null)
        setTrackingId(order.trackingId || "")
    }, [order])

    // 📦 Auto manage deliveredAt
    useEffect(() => {
        if (delivered && !deliveredAt) {
            setDeliveredAt(new Date())
        }
        if (!delivered) {
            setDeliveredAt(null)
        }
    }, [delivered])

    const handleSave = () => {
        onSave({
            orderStatus,
            paymentStatus,
            delivered,
            deliveredAt,
            trackingId,
        })
    }

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-md">
                {/* Order Info */}
                <div className="rounded-md border p-3 text-sm space-y-1 bg-muted/40 my-4">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Order ID</span>
                        <span className="font-mono font-medium">
                            #{order._id}
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Customer</span>
                        <span className="font-medium">
                            {order.user?.name || "N/A"}
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Email</span>
                        <span className="font-medium">
                            {order.user?.email}
                        </span>
                    </div>

                    {order.user?.phone && (
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Phone</span>
                            <span className="font-medium">
                                {order.user.phone}
                            </span>
                        </div>
                    )}
                </div>
                <DialogHeader>
                    <DialogTitle>Edit Order</DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    {/* Order Status */}
                    <div className="space-y-1">
                        <Label>Order Status</Label>
                        <Select
                            value={orderStatus}
                            onValueChange={(v) =>
                                setOrderStatus(v as Order["orderStatus"])
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {[
                                    "placed",
                                    "confirmed",
                                    "processing",
                                    "shipped",
                                    "delivered",
                                    "cancelled",
                                    "returned",
                                ].map((status) => (
                                    <SelectItem key={status} value={status}>
                                        {status}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Payment Status */}
                    <div className="space-y-1">
                        <Label>Payment Status</Label>
                        <Select
                            value={paymentStatus}
                            onValueChange={(v) =>
                                setPaymentStatus(v as Order["paymentStatus"])
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="paid">paid</SelectItem>
                                <SelectItem value="pending">pending</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Tracking ID */}
                    <div className="space-y-1">
                        <Label>Tracking ID</Label>
                        <Input
                            placeholder="e.g. DTDC123456"
                            value={trackingId}
                            onChange={(e) => setTrackingId(e.target.value)}
                        />
                    </div>

                    {/* Delivered */}
                    <div className="flex items-center justify-between pt-2">
                        <Label>Delivered</Label>
                        <Switch checked={delivered} onCheckedChange={setDelivered} />
                    </div>

                    {deliveredAt && (
                        <p className="text-sm text-muted-foreground">
                            Delivered at: {deliveredAt.toLocaleString()}
                        </p>
                    )}

                    {/* Actions */}
                    <div className="flex justify-end gap-2 pt-6">
                        <Button variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button onClick={handleSave}>
                            Save Changes
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
