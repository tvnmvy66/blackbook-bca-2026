"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Product } from "@/types/Products";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const rangeMap = {
    "new-arrivals": "new-arrivals",
    "go-to-earrings": "range/low",
    "luxury-picks": "range/high",
    "craftmanship": "range/medium",
};

export default function CategoryPage() {
    const { id } = useParams<{ id: string }>();
    const url = rangeMap[id as keyof typeof rangeMap];
    const [items, setItems] = useState<Product[]>([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Reset page when category changes
    useEffect(() => {
        setPage(1);
    }, [id]);

    useEffect(() => {
        if (!id) return;

        const controller = new AbortController();

        const fetchCategoryProducts = async () => {
            try {
                setIsLoading(true);
                setError(null);

                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/products/${url}?page=${page}`,
                    { signal: controller.signal }
                );

                if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);

                const data = await res.json();

                // ✅ If backend sends pagination meta
                setItems(data.data ?? data);
                setTotalPages(data.totalPages ?? 1);
            } catch (err: any) {
                if (err.name === "AbortError") return;
                console.error("Category fetch failed:", err);
                setError(err.message || "Something went wrong");
                setItems([]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchCategoryProducts();

        return () => controller.abort();
    }, [id, page]);

    return (
        <div className="bg-[--color-grad-section-from] min-h-screen w-full">
            <Navbar />

            <section className="min-h-screen py-6 sm:py-10 px-2 sm:px-4">
                <div className="max-w-7xl mx-auto">
                    <h1 className="font-serif text-center text-4xl sm:text-4xl md:text-5xl mb-6 capitalize">
                        {id.replace(/-/g, " ")}
                    </h1>

                    {error && (
                        <div className="mb-6 rounded-xl bg-red-50 border border-red-100 p-4 text-sm text-red-700 text-center">
                            Couldn’t load category — {error}
                        </div>
                    )}

                    {/* GRID */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-5">
                        {isLoading &&
                            Array.from({ length: 10 }).map((_, i) => (
                                <article
                                    key={i}
                                    className="bg-white rounded-xl border shadow-sm overflow-hidden"
                                >
                                    <div className="aspect-4/5 bg-gray-200 animate-pulse" />
                                    <div className="p-3 space-y-2">
                                        <div className="h-4 bg-gray-200 rounded animate-pulse" />
                                        <div className="h-5 w-24 bg-gray-200 rounded animate-pulse" />
                                    </div>
                                </article>
                            ))}

                        {!isLoading && items.length === 0 && !error && (
                            <div className="col-span-full text-center text-gray-500 py-12">
                                No products found in this category.
                            </div>
                        )}

                        {!isLoading &&
                            items.map((p) => {
                                const price = Number(p.price ?? 0);
                                const original = price + 300;

                                return (
                                    <Link
                                        key={p._id}
                                        href={`/products/${p._id}`}
                                        className="group block"
                                    >
                                        <article className="bg-white rounded-xl border shadow-sm overflow-hidden transition hover:shadow-lg active:scale-[0.98]">
                                            <div className="relative aspect-4/5 bg-white">
                                                <img
                                                    src={p.image || "/logo.png"}
                                                    alt={p.name}
                                                    className="absolute inset-0 w-full h-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                                                />
                                            </div>

                                            <div className="p-3 sm:p-4">
                                                <h3 className="text-sm sm:text-base font-semibold line-clamp-2">
                                                    {p.name}
                                                </h3>

                                                <div className="mt-2 flex items-center gap-2">
                                                    <span className="text-base sm:text-lg font-bold">
                                                        ₹{price.toLocaleString()}
                                                    </span>
                                                    <span className="text-xs sm:text-sm text-gray-400 line-through">
                                                        ₹{original.toLocaleString()}
                                                    </span>
                                                </div>
                                            </div>
                                        </article>
                                    </Link>
                                );
                            })}
                    </div>

                    {/* PAGINATION */}
                    {totalPages && (
                        <div className="mt-8 flex items-center justify-center gap-2 flex-wrap">
                            <button
                                disabled={page === 1}
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                className="px-4 py-2 rounded-lg border border-[[--color-accent-purple]] disabled:opacity-40 hover:bg-[[--color-accent-purple]] hover:text-white transition"
                            >
                                Prev
                            </button>

                            {Array.from({ length: totalPages }).map((_, i) => {
                                const pageNumber = i + 1;
                                return (
                                    <button
                                        key={pageNumber}
                                        onClick={() => setPage(pageNumber)}
                                        className={`h-9 w-9 rounded-lg border transition ${page === pageNumber
                                            ? "bg-[[--color-accent-purple]] text-white"
                                            : "hover:bg-[[--color-accent-purple]]/20"
                                            }`}
                                    >
                                        {pageNumber}
                                    </button>
                                );
                            })}

                            <button
                                disabled={page === totalPages}
                                onClick={() =>
                                    setPage((p) => Math.min(totalPages, p + 1))
                                }
                                className="px-4 py-2 rounded-lg border border-[[--color-accent-purple]] disabled:opacity-40 hover:bg-[[--color-accent-purple]] hover:text-white transition"
                            >
                                Next
                            </button>
                        </div>
                    )}


                </div>
            </section>

            <Footer />
        </div>
    );
}
