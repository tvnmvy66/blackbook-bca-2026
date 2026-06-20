"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@clerk/nextjs"
import { DataTable } from "./data-table"
import { columns as columnsFactory } from "./columns"
import type { Order, OrdersResponse } from "@/types/order"
import { OrderDetailsModal } from "@/components/order-details-modal"
import { EditOrderModal } from "@/components/edit-order-modal"
import { DeleteOrderDialog } from "@/components/delete-order-dialog"

export default function OrdersPage() {
    const { getToken } = useAuth()

    const [orders, setOrders] = useState<Order[]>([])
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [loading, setLoading] = useState(false)

    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
    const [open, setOpen] = useState(false)

    const [editOpen, setEditOpen] = useState(false)

    const [deleteOpen, setDeleteOpen] = useState(false)
    const [orderToDelete, setOrderToDelete] = useState<Order | null>(null)

    async function fetchOrders() {
        setLoading(true)

        const token = await getToken()
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/admin/orders?page=${page}`,
            {
                headers: { Authorization: `Bearer ${token}` },
                cache: "no-store",
            }
        )

        const data: OrdersResponse = await res.json()
        setOrders(data.data)
        setTotalPages(data.totalPages)
        setLoading(false)
    }

    const editOrder = async (update: any, id: String) => {
        try {
            const token = await getToken()
            // call backend
            await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/orders/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(update),
            })

            setEditOpen(false)
            await fetchOrders()
        } catch (error) {
            console.error(error)
        }
    }

    const deleteOrder = async () => {
        try {
            const token = await getToken()

            await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/orders/${orderToDelete?._id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            )

            setDeleteOpen(false)
            setOrderToDelete(null)
            await fetchOrders()
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {


        fetchOrders()
    }, [page, getToken])

    const columns = columnsFactory({
        onViewOrder: (order) => {
            setSelectedOrder(order)
            setOpen(true)
        },
        onEditOrder: (order) => {
            setSelectedOrder(order)
            setEditOpen(true)
        },
        onDeleteOrder: (order) => {
            setOrderToDelete(order)
            setDeleteOpen(true)
        },
    })

    return (
        <div className="container py-6 space-y-4 mx-auto w-full">
            <h1 className="text-4xl text-center font-bold my-10">Orders</h1>

            <DataTable
                columns={columns}
                data={orders}
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
                loading={loading}
            />

            {(open && selectedOrder) && (
                <OrderDetailsModal
                    order={selectedOrder}
                    onClose={() => setOpen(false)}
                />
            )}

            {(editOpen && selectedOrder) && (
                <EditOrderModal
                    open={editOpen}
                    order={selectedOrder}
                    onClose={() => setEditOpen(false)}
                    onSave={(update) => editOrder(update, selectedOrder._id)}
                />
            )}

            <DeleteOrderDialog
                open={deleteOpen}
                order={orderToDelete}
                onClose={() => {
                    setDeleteOpen(false)
                    setOrderToDelete(null)
                }}
                onConfirm={deleteOrder}
            />

        </div>
    )
}
