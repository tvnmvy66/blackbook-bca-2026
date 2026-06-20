export type ProductVariant = {
  productId: string
  color: string
}

export type Product = {
  _id: string

  name: string
  price: number
  originalPrice: number
  stock: number
  badges: string[]
  variant: ProductVariant[]
  description: string
  highlights: string[]
  about: string

  new: boolean
  soldout: boolean

  range: "low" | "medium" | "high"

  image: string        // main image
  images: string[]     // gallery images

  category?: string
  subcategory?: string
  collections?: string

  createdAt: string
  updatedAt: string
}

export type ProductsResponse = {
  data: Product[]
  page: number
  totalPages: number
}
