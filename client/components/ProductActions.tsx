"use client";

import { useWishlist } from "@/stores/useWishlist";
import { Heart } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/stores/useCart";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type Props = {
  product: any;
};

export default function ProductActions({ product }: Props) {
  const addItem = useCart((s) => s.addItem);
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter()
  if (!product) {
    return (
      <div className="p-4 rounded-md bg-red-50 text-red-700 text-sm">
        Product data not available.
      </div>
    );
  }

  const handleAddToCart = async () => {
    try {
      setError(null);
      setLoading(true);

      // simulate async safety (future API hooks)
      await Promise.resolve();

      addItem(
        {
          id: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
        },
        1
      );
      toast.success("Added item to Cart.")
    } catch (err) {
      toast.success("Error adding to cart please refresh page")
      console.error(err);
      setError("Failed to add item. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Title + Price */}
      <div>
        <h1 className="text-2xl font-semibold">{product.name}</h1>

        <p className="mt-1 text-lg font-medium">
          ₹{product.price?.toLocaleString?.() ?? product.price}
        </p>

        {product.new && (
          <span className="inline-block mt-2 text-xs font-medium px-2 py-1 rounded bg-green-100 text-green-700">
            NEW
          </span>
        )}
        {/* Color Variants */}
        {Array.isArray(product.variant) && product.variant.length > 0 && (
          <div className="flex w-full flex-wrap items-center gap-3 my-3">
            <div className="hidden md:flex items-center gap-2 text-xs uppercase tracking-wider text-zinc-600">
              Variants
            </div>
            {product.variant.map((v: any) => {
              const isActive = v.productId === product._id;

              const colorStyles: Record<string, string> = {
                silver: "bg-gradient-to-br from-zinc-200/50 to-zinc-400/50 text-zinc-800",
                gold: "bg-gradient-to-br from-yellow-300/50 to-amber-500/50 text-amber-900",
                "rose gold": "bg-gradient-to-br from-rose-200/50 to-rose-400/50 text-rose-900",
                ruby: "bg-gradient-to-br from-red-300/50 to-red-600/50 text-red-900",
                sapphire: "bg-gradient-to-br from-blue-300/50 to-blue-600/50 text-blue-900",
                emerald: "bg-gradient-to-br from-emerald-300/50 to-emerald-600/50 text-emerald-900",
                amethyst: "bg-gradient-to-br from-purple-300/50 to-purple-600/50 text-purple-900",
                pearl: "bg-gradient-to-br from-zinc-100/60 to-neutral-300/60 text-neutral-800",
                diamond: "bg-gradient-to-br from-sky-100/60 to-slate-300/60 text-slate-900",

              };

              return (
                <button
                  key={v._id}
                  type="button"
                  onClick={() => router.push(`/products/${v.productId}`)}
                  disabled={isActive}
                  className={`
              relative px-4 py-1.5 rounded-full text-sm font-medium capitalize
              transition-all duration-300 ease-out border backdrop-blur
              
             ${isActive
                      ? `
      ${colorStyles[v.color] ?? "bg-black text-white"}
      border-black/50
      ring-2 ring-black/50 ring-offset-2
      shadow-lg
      scale-105
      cursor-default
    `
                      : `
      ${colorStyles[v.color] ?? "bg-white text-gray-700"}
      border-gray-300
      hover:scale-105 hover:shadow-sm
      active:scale-95
    `
                    }
            `}
                >
                  {v.color}
                </button>
              );
            })}
          </div>
        )}
        <p className="mt-3 text-sm text-gray-700">
          {product.description}
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="text-sm text-red-600 bg-red-50 p-2 rounded">
          {error}
        </div>
      )}

      {/* CTA */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleAddToCart}
          disabled={loading || product.soldout}
          className="
            w-full py-3 rounded-full
            bg-[#C8A2C8] text-white text-sm font-medium
            transition-all duration-300 ease-in-out
            hover:bg-[#9F6BA0] hover:-translate-y-0.5
            active:scale-95
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        >
          {product.soldout
            ? "Sold out"
            : loading
              ? "Adding..."
              : "Add to cart"}
        </button>
        <button
          onClick={() => {
            const wasWishlisted = isWishlisted(product._id);
            toggleWishlist(product);
            toast.success(
              wasWishlisted
                ? "Removed from wishlist"
                : "Added to wishlist"
            );
          }}
          className="p-3 rounded-full border border-gray-300 bg-white text-gray-700 transition-all hover:shadow-sm active:scale-95"
          aria-label="Add to wishlist"
        >
          <Heart
            className={`w-5 h-5 ${
              isWishlisted(product._id)
                ? "fill-[#C8A2C8] text-[#C8A2C8]"
                : "text-gray-500"
            }`}
          />
        </button>
      </div>

      {/* Highlights */}
      {Array.isArray(product.highlights) && product.highlights.length > 0 && (
        <div>
          <h3 className="font-medium text-sm mb-1">Highlights</h3>
          <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
            {product.highlights.map((h: string, i: number) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>
      )}

      {/* About */}
      {product.about && (
        <div>
          <h3 className="font-medium text-sm mb-1">About</h3>
          <p className="text-sm text-gray-700">{product.about}</p>
        </div>
      )}
    </div>
  );
}
