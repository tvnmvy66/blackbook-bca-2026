"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { Product } from "@/types/Products";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Truck,
  Gem,
  HandCoins,
  Star,
  Heart, // Added
  Eye,    // Added
  X,      // Added for QuickViewModal
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/stores/useWishlist"; // Added

// ============================================================================
// 1. REUSABLE PRODUCT CARD COMPONENT
// ============================================================================

const getBadgeClasses = (badge: string) => {
    const baseClasses = "absolute top-3 left-3 z-10 text-white text-xs font-semibold px-3 py-1 rounded-full";
    switch (badge) {
        case "Sale":
            return `${baseClasses} bg-red-500`;
        case "New":
        case "New Arrival":
            return `${baseClasses} bg-green-500`;
        case "Limited Edition":
            return `${baseClasses} bg-purple-600`;
        case "Limited Stock":
            return `${baseClasses} bg-amber-500 text-black`;
        case "Bestseller":
        case "Trending":
        default:
            return `${baseClasses} bg-[#C8A2C8]`;
    }
};

const ProductCard = ({
  product,
  className = "",
  onQuickView,
  onToggleWishlist,
  isWishlisted,
}: {
  product: Product;
  className?: string;
  onQuickView: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}) => {
  const price = Number(product.price ?? 0);
  const originalPrice = product.originalPrice || price + 300;

  return (
    <article className={cn("group relative bg-white rounded-2xl overflow-hidden shadow-lg shadow-black/5 transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#C8A2C8]/30", className)}>
      {product.displayBadge && (
        <div className={getBadgeClasses(product.displayBadge)}>
          {product.displayBadge}
        </div>
      )}
      {/* Wishlist and QuickView buttons */}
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
      <Link
        href={`/products/${product._id}`}
        className="block"
      >
        <div className="aspect-square bg-white overflow-hidden rounded-t-2xl">
          <img
            src={product.image || "/logo.png"}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
          />
        </div>
        <div className="p-4 text-center">
          <h3 className="text-base font-medium text-black/80 line-clamp-2 mb-2" style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}>
            {product.name}
          </h3>
          <div className="flex justify-center gap-3 items-center mb-4">
            <span className="text-lg font-bold text-black/80">
              ₹{price.toLocaleString()}
            </span>
            {product.displayBadge === 'Sale' && product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ₹{originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <Button className="w-full bg-[#C8A2C8] text-white rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ease-in-out transform hover:bg-[#9F6BA0] hover:-translate-y-0.5">
            Buy Now
          </Button>
        </div>
      </Link>
    </article>
  );
};

const SkeletonCard = ({ className = "" }: { className?: string }) => (
  <div className={cn("bg-white rounded-2xl p-4 animate-pulse", className)}>
    <div className="bg-gray-200 rounded-md aspect-square mb-4" />
    <div className="h-4 bg-gray-200 rounded w-5/6 mx-auto mb-2" />
    <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto" />
  </div>
);

// ============================================================================
// 2. SECTION TITLE COMPONENT
// ============================================================================

const SectionTitle = ({ title }: { title: string }) => (
  <div className="text-center mb-12">
    <h2 className="text-4xl text-black/80">{title}</h2>
  </div>
);

// ============================================================================
// 3. SECTION-SPECIFIC LAYOUTS
// ============================================================================

// SECTION 1: NEW ARRIVALS (Featured Layout)
const NewArrivalsSection = ({
  items,
  isLoading,
  onQuickView,
  onToggleWishlist,
  isWishlisted,
}: {
  items: Product[];
  isLoading: boolean;
  onQuickView: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: (id: string) => boolean;
}) => {
  const featuredProduct = items[0];
  const otherProducts = items.slice(1, 5);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="New Arrivals" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {isLoading ? (
            <>
              <SkeletonCard className="h-full min-h-[400px] lg:min-h-[600px]" />
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {Array.from({ length: 4 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            </>
          ) : (
            <>
              {featuredProduct && (
                <ProductCard
                  product={featuredProduct}
                  onQuickView={onQuickView}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={isWishlisted(featuredProduct._id!)}
                />
              )}
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {otherProducts.map((p, i) => (
                  <ProductCard
                    key={p._id}
                    product={p}
                    onQuickView={onQuickView}
                    onToggleWishlist={onToggleWishlist}
                    isWishlisted={isWishlisted(p._id!)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

// SECTION 2: LUXURY PICKS (4-Column Grid)
const LuxuryPicksSection = ({
  items,
  isLoading,
  onQuickView,
  onToggleWishlist,
  isWishlisted,
}: {
  items: Product[];
  isLoading: boolean;
  onQuickView: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: (id: string) => boolean;
}) => (
  <section className="py-24 bg-[--color-section-light]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle title="Luxury Picks" />
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 md:grid-cols-4 sm:gap-x-6 lg:gap-x-8 lg:gap-y-10">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          : items
              .slice(0, 4)
              .map((p, i) => (
                <ProductCard
                  key={p._id}
                  product={p}
                  onQuickView={onQuickView}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={isWishlisted(p._id!)}
                />
              ))}
      </div>
    </div>
  </section>
);

const FullWidthBannerSection = () => (
  <section className="py-24 bg-white">
    <div className="relative overflow-hidden h-64">
      <img src="/banner2.png" alt="Banner" className="w-full h-full object-cover" />
    </div>
  </section>
);

// SECTION 3: PERFECT CRAFTSMANSHIP (Slider)
const CraftsmanshipSection = ({
  items,
  isLoading,
  onQuickView,
  onToggleWishlist,
  isWishlisted,
}: {
  items: Product[];
  isLoading: boolean;
  onQuickView: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: (id: string) => boolean;
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.offsetWidth * 0.75;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="pt-0 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div className="text-left">
            <h2 className="text-4xl text-black/80">Perfect Craftsmanship</h2>
          </div>
          <div className="hidden sm:flex gap-3">
            <Button
              onClick={() => scroll("left")}
              variant="outline"
              size="icon"
              className="rounded-full"
            >
              <ChevronLeft />
            </Button>
            <Button
              onClick={() => scroll("right")}
              variant="outline"
              size="icon"
              className="rounded-full"
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-x-4 sm:gap-x-6 lg:gap-x-8 pb-6 -mb-6 snap-x snap-mandatory"
          style={
            { scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties
          }
        >
          {isLoading
            ? Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="snap-start flex-shrink-0 w-3/4 sm:w-1/3 lg:w-1/5"
                >
                  <SkeletonCard />
                </div>
              ))
            : items.map((p, i) => (
                <div
                  key={p._id}
                  className="snap-start flex-shrink-0 w-3/4 sm:w-1/3 lg:w-1/5"
                >
                  <ProductCard
                    product={p}
                    onQuickView={onQuickView}
                    onToggleWishlist={onToggleWishlist}
                    isWishlisted={isWishlisted(p._id!)}
                  />
                </div>
              ))}
        </div>
      </div>
    </section>
  );
};

// SECTION 4: GO-TO EARRINGS (Minimal Grid)
const GoToEarringsSection = ({
  items,
  isLoading,
  onQuickView,
  onToggleWishlist,
  isWishlisted,
}: {
  items: Product[];
  isLoading: boolean;
  onQuickView: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: (id: string) => boolean;
}) => (
  <section className="py-24 bg-[--color-section-light]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle title="Go-To Earrings" />
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 sm:gap-x-6 lg:gap-x-8 lg:gap-y-10 max-w-5xl mx-auto">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          : items.slice(0, 6).map((p) => (
              <ProductCard
                key={p._id}
                product={p}
                onQuickView={onQuickView}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={isWishlisted(p._id!)}
              />
            ))}
      </div>
      <div className="mt-12 text-center">
        <Button
          asChild
          className="bg-[#C8A2C8] text-white rounded-full px-8 py-3 text-base font-medium transition-all duration-300 ease-in-out transform hover:bg-[#9F6BA0] hover:-translate-y-0.5"
        >
          <Link href="/collection/go-to-earrings">Shop All Earrings</Link>
        </Button>
      </div>
    </div>
  </section>
);

// ============================================================================
// 5. TRUST BADGES SECTION
// ============================================================================
const trustBadges = [
  {
    icon: ShieldCheck,
    title: "Secure Checkout",
    description: "Guaranteed safe & secure.",
  },
  {
    icon: HandCoins,
    title: "Cash on Delivery",
    description: "Pay upon receiving your order.",
  },
  {
    icon: Gem,
    title: "Premium Quality",
    description: "Crafted with the finest materials.",
  },
  {
    icon: Truck,
    title: "Fast Shipping",
    description: "Swift delivery to your door.",
  },
];

const TrustBadgeCard = ({ badge }: { badge: (typeof trustBadges)[0] }) => (
  <div className="group bg-white rounded-2xl p-4 md:p-5 border border-[#EFE7F4] shadow-lg shadow-black/5 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl hover:shadow-[#C8A2C8]/20">
    <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4 text-center md:text-left">
      <div className="bg-[#F4ECF7] p-3 rounded-full flex-shrink-0">
        <badge.icon
          className="w-7 h-7 text-[#C8A2C8]"
          strokeWidth={1.5}
        />
      </div>
      <div>
        <h3 className="text-sm md:text-base font-semibold text-black/80">{badge.title}</h3>
        <p className="text-xs md:text-sm text-black/60">{badge.description}</p>
      </div>
    </div>
  </div>
);

const TrustBadgesSection = () => (
  <section className="bg-[#FAF7FB] py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {trustBadges.map((badge) => (
          <TrustBadgeCard key={badge.title} badge={badge} />
        ))}
      </div>
    </div>
  </section>
);

// ============================================================================
// 6. TESTIMONIALS SECTION
// ============================================================================
const testimonials = [
  { stars: 5, text: "Absolutely in love with my new necklace! The quality is outstanding, and it looks even more beautiful in person. The packaging was also so lovely.", author: "Priya Sharma", date: "March 10, 2026" },
  { stars: 5, text: "I bought the silver hoops and I've been wearing them non-stop. They are lightweight, stylish, and go with everything. Highly recommend!", author: "Ananya Reddy", date: "March 08, 2026" },
  { stars: 4, text: "Beautiful earrings, though a bit smaller than I expected. Still, the craftsmanship is excellent. The delivery was surprisingly fast.", author: "Sneha Patel", date: "March 05, 2026" },
  { stars: 5, text: "The customer service was fantastic. They helped me choose the perfect gift for my sister's birthday. She was thrilled! Thank you, Julora.", author: "Rohan Gupta", date: "March 02, 2026" },
  { stars: 5, text: "This is my second purchase from Julora and I'm once again impressed. The premium quality is consistent. My go-to for elegant jewelry.", author: "Meera Krishnan", date: "February 28, 2026" },
  { stars: 4, text: "The bracelet is gorgeous and feels very luxurious. My only wish is that it came in more sizes. The lavender packaging is a very nice touch.", author: "Aditi Rao", date: "February 25, 2026" },
  { stars: 5, text: "Fast shipping and the product was exactly as described. The secure checkout process was smooth and gave me peace of mind. Will be back for more!", author: "Fatima Khan", date: "February 22, 2026" },
  { stars: 5, text: "The attention to detail is just amazing. From the product to the unboxing experience, everything felt so premium. I'm a customer for life!", author: "Dia Mirza", date: "February 20, 2026" },
];

const StarRating = ({ rating, className }: { rating: number; className?: string }) => (
  <div className={cn("flex items-center gap-0.5", className)}>
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={cn(
          "w-4 h-4",
          i < rating ? "text-[#D4AF37] fill-[#D4AF37]" : "text-gray-300"
        )}
      />
    ))}
  </div>
);

const ReviewCard = ({ review }: { review: (typeof testimonials)[0] }) => (
  <div className="bg-white rounded-2xl shadow-lg shadow-black/5 border border-[#EFE7F4] p-6 w-[350px] flex-shrink-0">
    <StarRating rating={review.stars} />
    <p className="mt-4 text-black/80 text-base leading-relaxed line-clamp-4">{review.text}</p>
    <div className="mt-4 flex items-center">
      <div>
        <p className="font-semibold text-black/90">{review.author}</p>
        <p className="text-sm text-black/60">{review.date}</p>
      </div>
    </div>
  </div>
);

const ScrollingRow = ({ reviews, reverse = false }: { reviews: (typeof testimonials), reverse?: boolean }) => (
  <div className="group w-full inline-flex flex-nowrap overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)] gap-6">
      <ul className={cn("flex items-center justify-start shrink-0 gap-6 group-hover:[animation-play-state:paused]", reverse ? "animate-scroll-reverse" : "animate-scroll")}>
          {reviews.map((review, i) => (
              <ReviewCard key={`1-${i}`} review={review} />
          ))}
      </ul>
      <ul className={cn("flex items-center justify-start shrink-0 gap-6 group-hover:[animation-play-state:paused]", reverse ? "animate-scroll-reverse" : "animate-scroll")} aria-hidden="true">
          {reviews.map((review, i) => (
              <ReviewCard key={`2-${i}`} review={review} />
          ))}
      </ul>
  </div>
);

const TestimonialsSection = () => (
  <section className="bg-[#FAF7FB] py-24">
    <div className="max-w-screen-2xl mx-auto">
      <div className="text-center mb-16 px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl text-black/80">Cherished by Our Customers</h2>
      </div>
      <div className="space-y-6">
        <ScrollingRow reviews={testimonials.slice(0, 4)} />
        <ScrollingRow reviews={testimonials.slice(4)} reverse />
      </div>
    </div>
  </section>
);

// ============================================================================
// QuickViewModal Component (Copied from category page)
// ============================================================================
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
// 7. MAIN HOME PAGE COMPONENT
// ============================================================================

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [luxuryPicks, setLuxuryPicks] = useState<Product[]>([]);
  const [craftmanship, setCraftmanship] = useState<Product[]>([]);
  const [gotoItems, setGotoItems] = useState<Product[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null); // Added

  const { toggleWishlist, isWishlisted } = useWishlist(); // Added

  useEffect(() => {
    const controller = new AbortController();

    const fetchItems = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL;
        const requests = [
          fetch(`${baseUrl}/api/products/new-arrivals`, {
            signal: controller.signal,
          }),
          fetch(`${baseUrl}/api/products/range/high`, {
            signal: controller.signal,
          }),
          fetch(`${baseUrl}/api/products/range/medium`, {
            signal: controller.signal,
          }),
          fetch(`${baseUrl}/api/products/range/low`, {
            signal: controller.signal,
          }),
        ];

        const responses = await Promise.all(requests);
        const failedResponse = responses.find((res) => !res.ok);
        if (failedResponse) {
          throw new Error(`Failed to fetch: ${failedResponse.url}`);
        }

        const [
          newArrivalsData,
          luxuryPicksData,
          craftmanshipData,
          gotoItemsData,
        ] = await Promise.all(responses.map((res) => res.json()));

        setNewArrivals(newArrivalsData.data);
        setLuxuryPicks(luxuryPicksData.data);
        setCraftmanship(craftmanshipData.data);
        setGotoItems(gotoItemsData.data);
      } catch (err: any) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something broke");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchItems();
    return () => controller.abort();
  }, []);

  return (
    <div>
      {error && (
        <div className="max-w-4xl mx-auto my-6 bg-red-50 text-red-700 p-3 rounded-md text-sm">
          Couldn't load products — {error}
        </div>
      )}

      <NewArrivalsSection items={newArrivals} isLoading={isLoading} onQuickView={setQuickViewProduct} onToggleWishlist={toggleWishlist} isWishlisted={isWishlisted} />
      <TrustBadgesSection />
      <LuxuryPicksSection items={luxuryPicks} isLoading={isLoading} onQuickView={setQuickViewProduct} onToggleWishlist={toggleWishlist} isWishlisted={isWishlisted} />
      <FullWidthBannerSection />
      <CraftsmanshipSection items={craftmanship} isLoading={isLoading} onQuickView={setQuickViewProduct} onToggleWishlist={toggleWishlist} isWishlisted={isWishlisted} />
      <GoToEarringsSection items={gotoItems} isLoading={isLoading} onQuickView={setQuickViewProduct} onToggleWishlist={toggleWishlist} isWishlisted={isWishlisted} />
      <TestimonialsSection />

      {quickViewProduct && <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />} {/* Added */}
    </div>
  );
}
