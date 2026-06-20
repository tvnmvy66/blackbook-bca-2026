"use client"

import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import type { Product } from "@/types/product"

export function columns({
  onViewProduct,
  onEditProduct,
  onDeleteProduct,
}: {
  onViewProduct: (product: Product) => void
  onEditProduct: (product: Product) => void
  onDeleteProduct: (product: Product) => void
}): ColumnDef<Product>[] {
  return [
    {
      header: "Name",
      accessorKey: "name",
    },
    {
      header: "Price",
      accessorKey: "price",
      cell: ({ row }) => `₹${row.original.price}`,
    },
    {
      header: "Range",
      accessorKey: "range",
      cell: ({ row }) => (
        <span className="capitalize">{row.original.range}</span>
      ),
    },
    {
      header: "New",
      cell: ({ row }) =>
        row.original.new ? "✅" : "—",
    },
    {
      header: "Sold Out",
      cell: ({ row }) =>
        row.original.soldout ? "✅" : "❌",
    },
    {
      header: "Category",
      accessorKey: "category",
    },
    {
      header: "SubCategory",
      accessorKey: "subcategory",
    },
    {
      header: "Collection",
      accessorKey: "collections",
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const product = row.original

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>

              <DropdownMenuItem
                onClick={() =>
                  navigator.clipboard.writeText(row.original._id)
                }
              >
                Copy Product Id
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => onViewProduct(product)}
              >
                View
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => onEditProduct(product)}
              >
                Edit
              </DropdownMenuItem>

              <DropdownMenuItem
                className="text-red-600"
                onClick={() => onDeleteProduct(product)}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]
}
