export type OrderItem = {
  _id: string
  productId: string
  name: string
  image: string
  price: number
  quantity: number
  total: number
}

export type ShippingAddress = {
  line1: string
  line2: string
  landmark?: string
  city: string
  state: string
  pin: string
}

export type Order = {
  _id: string
  order_id?: string

  user: {
    name: string
    email: string
    phone: string
  }

  items: OrderItem[]

  shippingAddress: ShippingAddress

  paymentMethod: "COD" | "Prepaid"
  paymentStatus: "pending" | "paid"

  orderStatus:
    | "placed"
    | "confirmed"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled"
    | "returned"
    | "pending"

  totalAmount: number
  delivered: boolean

  payment_id?: string
  deliveredAt?: Date | null
  trackingId?: string
  createdAt: string
  updatedAt?: string
}

export type OrdersResponse = {
  data: Order[]
  total: number
  page: number
  totalPages: number
}
