"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@clerk/nextjs"

import { DataTable } from "./data-table"
import { columns as columnsFactory } from "./columns"

import type { Product, ProductsResponse } from "@/types/product"

import { ProductDetailsModal } from "@/components/product-details-modal"
import { EditProductModal } from "@/components/edit-product-modal"
import { DeleteProductDialog } from "@/components/delete-product-dialog"

import { CreateProductModal } from "@/components/create-product"
import { Button } from "@/components/ui/button"

export default function ProductsPage() {
  const { getToken } = useAuth()

  const [products, setProducts] = useState<Product[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const [viewOpen, setViewOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)

  const [deleteOpen, setDeleteOpen] = useState(false)
  const [productToDelete, setProductToDelete] = useState<Product | null>(null)

  const [createOpen, setCreateOpen] = useState(false)

  async function fetchProducts() {
    try {
      setLoading(true)
      const token = await getToken()

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/products?page=${page}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        }
      )

      const data: ProductsResponse = await res.json()
      console.log(data)
      setProducts(data.data)
      setTotalPages(data.totalPages)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const editProduct = async (update: Partial<Product>, id: string) => {
    try {
      const token = await getToken()

      await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/products/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(update),
        }
      )

      setEditOpen(false)
      await fetchProducts()
    } catch (err) {
      console.error(err)
    }
  }

  const deleteProduct = async () => {
    if (!productToDelete) return

    try {
      const token = await getToken()

      await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/products/${productToDelete._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setDeleteOpen(false)
      setProductToDelete(null)
      await fetchProducts()
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [page, getToken])

  const columns = columnsFactory({
    onViewProduct: (product) => {
      setSelectedProduct(product)
      setViewOpen(true)
    },
    onEditProduct: (product) => {
      setSelectedProduct(product)
      setEditOpen(true)
    },
    onDeleteProduct: (product) => {
      setProductToDelete(product)
      setDeleteOpen(true)
    },
  })

  return (
    <div className="container mx-auto py-6 space-y-4">
      <h1 className="text-4xl font-bold text-center mt-10">
        Products
      </h1>
      <div className="flex justify-end mx-10">
        <Button onClick={() => setCreateOpen(true)}>
          + Add Product
        </Button>
      </div>
      <DataTable
        columns={columns}
        data={products}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        loading={loading}
      />

      {viewOpen && selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => setViewOpen(false)}
        />
      )}

      {editOpen && selectedProduct && (
        <EditProductModal
          open={editOpen}
          product={selectedProduct}
          onClose={() => setEditOpen(false)}
          onSave={(update) =>
            editProduct(update, selectedProduct._id)
          }
        />
      )}

      <DeleteProductDialog
        open={deleteOpen}
        product={productToDelete}
        onClose={() => {
          setDeleteOpen(false)
          setProductToDelete(null)
        }}
        onConfirm={deleteProduct}
      />

      <CreateProductModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={fetchProducts}
      />
    </div>
  )
}
