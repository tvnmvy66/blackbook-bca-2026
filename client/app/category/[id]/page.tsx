"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Product } from "@/types/Products";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ChevronDown, Heart, Eye, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/stores/useWishlist";

// ============================================================================
// Constants
// ============================================================================

const ITEMS_PER_PAGE = 8;

const SORT_OPTIONS = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest' },
];

const PRICE_OPTIONS = [
    { min: 0, max: 100000, label: 'All Prices' },
    { min: 0, max: 1000, label: 'Under ₹1,000' },
    { min: 1000, max: 5000, label: '₹1,000 - ₹5,000' },
    { min: 5000, max: 10000, label: '₹5,000 - ₹10,000' },
    { min: 10000, max: 100000, label: 'Over ₹10,000' },
];

const AVAILABILITY_OPTIONS = [
    { value: 'all', label: 'Availability' },
    { value: 'in-stock', label: 'In Stock' },
    { value: 'out-of-stock', label: 'Out of Stock' },
];

// ============================================================================
// UI Components
// ============================================================================

const Breadcrumb = ({ category }: { category: string }) => (
  <nav aria-label="Breadcrumb" className="text-sm text-[#3B2F2F]/60">
    <ol className="flex items-center justify-center gap-2">
      <li><Link href="/" className="hover:text-[#9F6BA0]">Home</Link></li>
      <li><span className="text-[#C8A2C8]">&gt;</span></li>
      <li className="capitalize font-medium text-[#3B2F2F]">{category}</li>
    </ol>
  </nav>
);

const CategoryHero = ({ title, description }: { title: string, description: string }) => (
  <section className="bg-[#F4ECF7] py-16 relative overflow-hidden">
    <div className="absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 w-64 h-64 bg-gradient-to-br from-white to-[#F4ECF7] rounded-full opacity-50" />
    <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-80 h-80 bg-gradient-to-tl from-white to-[#F4ECF7] rounded-full opacity-50" />
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
      <Breadcrumb category={title} />
      <h1 className="text-4xl md:text-5xl font-serif text-[#3B2F2F] capitalize mt-4">
        {title}
      </h1>
      <p className="text-lg text-[#3B2F2F]/70 mt-4 max-w-2xl mx-auto">
        {description}
      </p>
    </div>
  </section>
);

const FilterSortBar = ({ sortOption, setSortOption, priceOption, setPriceOption, availability, setAvailability }: any) => (
  <div className="mb-8 p-3 bg-white/60 rounded-xl shadow-sm flex flex-wrap items-center justify-between gap-4">
    <div className="flex items-center gap-3 flex-wrap">
      <span className="font-medium text-sm text-[#3B2F2F]">Filters:</span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="flex items-center gap-2 bg-white rounded-full text-sm font-normal">
            {availability.label} <ChevronDown size={16} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuRadioGroup value={availability.value} onValueChange={(v) => setAvailability(AVAILABILITY_OPTIONS.find(o => o.value === v))}>
            {AVAILABILITY_OPTIONS.map(option => (
              <DropdownMenuRadioItem key={option.value} value={option.value}>{option.label}</DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="flex items-center gap-2 bg-white rounded-full text-sm font-normal">
            {priceOption.label} <ChevronDown size={16} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuRadioGroup value={priceOption.label} onValueChange={(v) => setPriceOption(PRICE_OPTIONS.find(o => o.label === v))}>
            {PRICE_OPTIONS.map(option => (
              <DropdownMenuRadioItem key={option.label} value={option.label}>{option.label}</DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
    <div className="flex items-center gap-2">
      <span className="font-medium text-sm text-[#3B2F2F]">Sort by:</span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="flex items-center gap-2 bg-white rounded-full text-sm font-normal">
            {sortOption.label} <ChevronDown size={16} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuRadioGroup value={sortOption.value} onValueChange={(v) => setSortOption(SORT_OPTIONS.find(o => o.value === v))}>
            {SORT_OPTIONS.map(option => (
              <DropdownMenuRadioItem key={option.value} value={option.value}>{option.label}</DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  </div>
);

const ProductCard = ({ product, onQuickView, onToggleWishlist, isWishlisted }: { product: Product, onQuickView: (product: Product) => void, onToggleWishlist: (product: Product) => void, isWishlisted: boolean }) => {
  const price = Number(product.price ?? 0);
  const original = price + 300;
  
  return (
    <article className="group relative bg-white rounded-2xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {product.new && <div className="text-xs font-semibold px-3 py-1 bg-[#E3D3EC] text-[#3B2F2F] rounded-full">New</div>}
        {product.soldout && <div className="text-xs font-semibold px-3 py-1 bg-gray-500 text-white rounded-full">Sold Out</div>}
      </div>
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button 
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggleWishlist(product); }}
            className="w-9 h-9 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-full hover:bg-white"
        >
            <Heart size={18} className={cn("text-[#9F6BA0] transition-all", isWishlisted && "fill-current text-[#9F6BA0]")} />
        </button>
        <button 
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onQuickView(product); }}
            className="w-9 h-9 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-full hover:bg-white"
        >
            <Eye size={18} className="text-[#9F6BA0]" />
        </button>
      </div>
      <Link href={`/products/${product._id}`} className="block">
        <div className="aspect-square bg-white overflow-hidden p-4">
          <img
            src={product.image || "/logo.png"}
            alt={product.name}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-4 text-center border-t border-gray-100">
          <h3 className="text-base font-medium text-[#3B2F2F] line-clamp-2 mb-2">
            {product.name}
          </h3>
          <div className="flex justify-center gap-3 items-center">
            <span className="text-lg font-bold text-[#3B2F2F]">
              ₹{price.toLocaleString()}
            </span>
            <span className="text-sm text-[#9F6BA0] line-through">
              ₹{original.toLocaleString()}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
};

const SkeletonCard = () => (
    <div className="bg-white/80 rounded-2xl p-4 animate-pulse">
      <div className="bg-gray-200 rounded-md aspect-square mb-4" />
      <div className="h-4 bg-gray-200 rounded w-5/6 mx-auto mb-2" />
      <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto" />
    </div>
);

const QuickViewModal = ({ product, onClose }: { product: Product, onClose: () => void }) => {
    if (!product) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in-0"
            onClick={onClose}
        >
            <div 
                className="relative bg-white rounded-2xl shadow-xl w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 p-8 animate-in zoom-in-95"
                onClick={(e) => e.stopPropagation()}
            >
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors z-10">
                    <X size={24} />
                </button>
                
                <div className="bg-gray-100 rounded-lg flex items-center justify-center p-4">
                    <img src={product.image} alt={product.name} className="max-h-[400px] object-contain" />
                </div>

                <div className="flex flex-col">
                    <h2 className="text-3xl font-serif text-[#3B2F2F]">{product.name}</h2>
                    <div className="flex items-center gap-3 mt-4">
                        <span className="text-2xl font-bold text-[#3B2F2F]">
                            ₹{product.price.toLocaleString()}
                        </span>
                        <span className="text-lg text-[#9F6BA0] line-through">
                            ₹{(product.price + 300).toLocaleString()}
                        </span>
                    </div>
                    <div className="prose prose-sm mt-4 text-gray-600 line-clamp-4">
                        <p>{product.description}</p>
                    </div>
                    <div className="mt-auto pt-6">
                         <Button asChild className="w-full bg-gradient-to-r from-[#C8A2C8] to-[#9F6BA0] text-white rounded-full px-8 py-3 font-semibold text-base">
                            <Link href={`/products/${product._id}`}>View Full Details</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// ============================================================================
// Main Page Component
// ============================================================================

export default function CategoryPage() {
    const { id } = useParams<{ id: string }>();
    
    const [allProducts, setAllProducts] = useState<Product[]>([]);
    const [sortOption, setSortOption] = useState(SORT_OPTIONS[0]);
    const [priceOption, setPriceOption] = useState(PRICE_OPTIONS[0]);
    const [availability, setAvailability] = useState(AVAILABILITY_OPTIONS[0]);
    const [items, setItems] = useState<Product[]>([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

    const { toggleWishlist, isWishlisted } = useWishlist();

    const categoryDetails = {
        title: id ? id.replace(/-/g, " ") : "Category",
        description: "Discover our exquisite collection, where timeless elegance meets modern craftsmanship. Each piece is a testament to beauty, designed to adorn your every moment.",
    };

    useEffect(() => {
        if (!id) return;
        const controller = new AbortController();
        const fetchAllCategoryProducts = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/products/subcategory/${id}`,
                    { signal: controller.signal }
                );
                if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
                const data = await res.json();
                setAllProducts(data.data ?? data);
            } catch (err: any) {
                if (err.name === "AbortError") return;
                setError(err.message || "Something went wrong");
                setAllProducts([]);
            } finally {
                setIsLoading(false);
            }
        };
        fetchAllCategoryProducts();
        return () => controller.abort();
    }, [id]);

    useEffect(() => {
        let processedProducts = [...allProducts];

        if (availability.value === 'in-stock') {
            processedProducts = processedProducts.filter(p => !p.soldout);
        } else if (availability.value === 'out-of-stock') {
            processedProducts = processedProducts.filter(p => p.soldout);
        }

        processedProducts = processedProducts.filter(p => p.price >= priceOption.min && p.price <= priceOption.max);

        switch (sortOption.value) {
            case 'price-asc':
                processedProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                processedProducts.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                processedProducts.reverse();
                break;
            case 'featured':
            default:
                processedProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }

        const newTotalPages = Math.ceil(processedProducts.length / ITEMS_PER_PAGE);
        setTotalPages(newTotalPages);

        const startIndex = (page - 1) * ITEMS_PER_PAGE;
        setItems(processedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE));

    }, [allProducts, sortOption, priceOption, availability, page]);

    useEffect(() => {
        setPage(1);
    }, [sortOption, priceOption, availability]);

    return (
        <div className="bg-white min-h-screen w-full">
            <CategoryHero {...categoryDetails} />

            <main className="bg-[#F4ECF7] py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FilterSortBar 
                        sortOption={sortOption}
                        setSortOption={setSortOption}
                        priceOption={priceOption}
                        setPriceOption={setPriceOption}
                        availability={availability}
                        setAvailability={setAvailability}
                    />

                    {error && (
                        <div className="mb-6 rounded-xl bg-red-50 border border-red-100 p-4 text-sm text-red-700 text-center">
                            Couldn’t load products — {error}
                        </div>
                    )}

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {isLoading && Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}

                        {!isLoading && items.length === 0 && !error && (
                            <div className="col-span-full text-center text-gray-500 py-12">
                                No products found with the selected filters.
                            </div>
                        )}

                        {!isLoading && items.map((p) => (
                            <ProductCard 
                                key={p._id} 
                                product={p} 
                                onQuickView={setQuickViewProduct}
                                onToggleWishlist={toggleWishlist}
                                isWishlisted={isWishlisted(p._id!)}
                            />
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <div className="mt-12 flex items-center justify-center gap-2 flex-wrap">
                            <Button
                                variant="outline"
                                size="icon"
                                disabled={page === 1}
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                className="bg-white/80 rounded-full"
                            >
                                <ChevronDown className="-rotate-90" size={20} />
                            </Button>

                            {Array.from({ length: totalPages }).map((_, i) => {
                                const pageNumber = i + 1;
                                return (
                                    <button
                                        key={pageNumber}
                                        onClick={() => setPage(pageNumber)}
                                        className={`h-10 w-10 rounded-full transition-colors ${page === pageNumber
                                            ? "bg-[#C8A2C8] text-white shadow-md"
                                            : "bg-white/60 hover:bg-white"
                                            }`}
                                    >
                                        {pageNumber}
                                    </button>
                                );
                            })}

                            <Button
                                variant="outline"
                                size="icon"
                                disabled={page === totalPages}
                                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                className="bg-white/80 rounded-full"
                            >
                                <ChevronDown className="rotate-90" size={20} />
                            </Button>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
            
            {quickViewProduct && <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />}
        </div>
    );
}
