"use client"

import { ColumnDef } from "@tanstack/react-table"
import type { Order } from "@/types/order"
import { MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function columns({
  onViewOrder,
  onEditOrder,
  onDeleteOrder
}: {
  onViewOrder: (order: Order) => void,
  onEditOrder: (order: Order) => void,
  onDeleteOrder: (order: Order) => void
}): ColumnDef<Order>[] {
  return [
    {
      accessorKey: "order_id",
      header: "Order ID",
      cell: ({ row }) => row.original._id.slice(-7),
    },
    {
      header: "Customer Email",
      cell: ({ row }) => row.original.user.email,
    },
    {
      accessorKey: "paymentMethod",
      header: "Payment",
    },
    {
      accessorKey: "paymentStatus",
      header: "Payment Status",
      cell: ({ row }) => (
        <span className="capitalize">{row.original.paymentStatus}</span>
      ),
    },
    {
      accessorKey: "orderStatus",
      header: "Order Status",
      cell: ({ row }) => (
        <span className="capitalize">{row.original.orderStatus}</span>
      ),
    },
    {
      accessorKey: "totalAmount",
      header: "Amount",
      cell: ({ row }) => (
        <span className="font-medium">
          ₹{row.original.totalAmount.toFixed(2)}
        </span>
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Date",
      cell: ({ row }) =>
        new Date(row.original.createdAt).toLocaleDateString(),
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>

            <DropdownMenuItem
              onClick={() =>
                navigator.clipboard.writeText(row.original._id)
              }
            >
              Copy Order Id
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={() => onViewOrder(row.original)}
            >
              View Order Details
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onEditOrder(row.original)}
            >
              Edit Order Details
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDeleteOrder(row.original)}
            >
              Delete Order
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ]
}
