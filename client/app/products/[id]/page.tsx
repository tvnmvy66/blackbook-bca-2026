"use client";

import { Product } from "@/types/Products";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import ProductGallery from "@/components/ProductGallery";
import ProductActions from "@/components/ProductActions";
import ProductReviews from "@/components/ProductReviews";
import Footer from "@/components/footer";

import SkeletonProductGallery from "@/components/skeletons/SkeletonProductGallery";
import SkeletonProductActions from "@/components/skeletons/SkeletonProductActions";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/products/info/${id}`
        );

        if (!res.ok) {
          throw new Error(`API error: ${res.status}`);
        }

        const data = await res.json();
        setProduct(data);
      } catch (err: any) {
        console.error("fetchProduct error:", err);
        setError("Product not found.");
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  /* ---------------- STATES ---------------- */

  if (loading) {
    return (
      <main className="min-h-screen w-full flex flex-col bg-[--color-grad-section-from]">
        <div className="px-6 lg:px-24 py-12 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <SkeletonProductGallery />
            <SkeletonProductActions />
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-8">
        <h1 className="text-xl font-bold mb-2">Product not found 😵</h1>
        <p className="text-sm text-gray-600">
          Checked ID: <code>{id}</code>
        </p>
      </main>
    );
  }

  /* ---------------- UI ---------------- */

  return (
    <main className="min-h-screen w-full flex flex-col bg-[--color-grad-section-from]">
      <div className="px-6 lg:px-24 py-12 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <ProductGallery
primaryImage={product.image}
secondaryImages={product.images ?? []}
/>

          <section>
            <ProductActions product={product} />
            {/* add more product info here */}
          </section>
        </div>
      </div>
      {product._id && <ProductReviews productId={product._id} />}

      <Footer />
    </main>
  );
}
