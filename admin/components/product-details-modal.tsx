"use client"

import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { X } from "lucide-react"
import { useState } from "react"
import { Product } from "@/types/product"
import Image from "next/image"
import { useRouter } from "next/navigation"

type Props = {
  product: Product
  onClose: () => void
}

export function ProductDetailsModal({ product, onClose }: Props) {
  const [activeImage, setActiveImage] = useState(product.images[0])
  const router = useRouter()

  if (!product) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-2 sm:p-6">

      {/* CARD */}
      <Card className="
        relative 
        w-full 
        max-w-6xl 
        max-h-[95vh]
        overflow-hidden
        rounded-xl
      ">

        {/* Sticky Close */}
        <Button
          size="icon"
          variant="ghost"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 bg-white/80 backdrop-blur"
        >
          <X className="h-5 w-5" />
        </Button>

        {/* SCROLL AREA */}
        <div className="overflow-y-auto max-h-[95vh]">
          <CardContent className="
            grid 
            grid-cols-1 
            md:grid-cols-2 
            gap-6 
            p-4 
            sm:p-6
          ">

            {/* LEFT – Images */}
            <section className="space-y-4">
              <div className="relative aspect-square rounded-lg border bg-white">
                <img
                  src={`${activeImage}`}
                  alt={product.name}
                  className="absolute inset-0 h-full w-full object-contain rounded-lg"
                />
              </div>

              <div className="flex gap-3 overflow-x-auto p-1">
                {product.images.map((img) => (
                  <button
                    key={img}
                    onClick={() => setActiveImage(img)}
                    className={`
                      relative h-20 w-20 shrink-0 rounded-md border overflow-hidden
                      ${activeImage === img ? "ring-2 ring-black" : "opacity-80"}
                    `}
                  >
                    <img
                      src={`${img}`}
                      alt="thumb"
                      className="absolute inset-0 h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            </section>

            {/* RIGHT – Details */}
            <section className="space-y-5">

              {/* Title + Price */}
              <div className="space-y-1">
                <h1 className="text-xl sm:text-2xl font-semibold leading-tight">
                  {product.name}
                </h1>

                <div className="flex items-center gap-3">
                  <p className="text-xl font-bold">₹{product.price}</p>
                  {product.new && (
                    <Badge className="bg-green-100 text-green-800">
                      NEW
                    </Badge>
                  )}
                </div>
              </div>

              {/* Variants */}
              {Array.isArray(product.variant) && product.variant.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Variants</p>

                  <div className="flex flex-wrap gap-2">
                    {product.variant.map((v: any) => {
                      const isActive = v.productId === product._id

                      return (
                        <button
                          key={v._id}
                          disabled={isActive}
                          className={`
                            px-3 py-1.5 rounded-full text-sm border transition
                            ${isActive
                              ? "bg-black text-white border-black cursor-default"
                              : "border-zinc-300 hover:border-black"}
                          `}
                        >
                          {v.color}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              {/* CTA */}
              <Button className="w-full h-11 text-base">
                Add to cart
              </Button>

              <Separator />

              {/* Highlights */}
              {product.highlights?.length > 0 && (
                <section>
                  <h3 className="font-semibold mb-2">Highlights</h3>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                    {product.highlights.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </section>
              )}

              {product.about && (
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {product.about}
                </p>
              )}

            </section>

          </CardContent>
        </div>
      </Card>
    </div>
  )
}
