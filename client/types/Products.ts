// Products.ts
import { z } from "zod";

export const ProductSchema = z
  .object({
    _id: z.string().optional(),
    name: z.string().min(1, "name is required"),
    image: z.string(),
    images: z.array(z.string()).optional(),
    price: z
      .number({
        error: "price must be a number",
      })
      .int("price must be an integer")
      .nonnegative("price can't be negative"),
    originalPrice: z.number().optional(),
    stock: z.number().optional(),
    badges: z.array(z.string()).optional(),
    displayBadge: z.string().nullable().optional(),
    description: z.string().min(1, "description is required"),
    highlights: z.array(z.string().min(1)).default([]),
    about: z.string().min(1, "about is required"),
    new: z.boolean().default(true),
    range: z.enum(["high", "medium", "low"]).default("medium"),
    soldout: z.boolean().default(true),
  })

export const ProductsArraySchema = z.array(ProductSchema);

export type Product = z.infer<typeof ProductSchema>;
export type Products = z.infer<typeof ProductsArraySchema>;

export default ProductSchema;
