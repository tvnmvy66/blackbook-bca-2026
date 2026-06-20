
"use client";

import Link from "next/link";
import { useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

// Mock data, assuming categories will be passed as props dynamically.
const defaultCategories = [
  {
    name: "Jhumkas",
    href: "/category/jhumkas",
    image: "/5.webp",
  },
  {
    name: "Studs",
    href: "/category/studs",
    image: "/4.webp",
  },
  {
    name: "Chandbalis",
    href: "/category/chandbalis",
    image: "/3.webp",
  },
  {
    name: "Drops",
    href: "/category/drops",
    image: "1.webp",
  },
  {
    name: "Danglers",
    href: "/category/danglers",
    image: "/7.webp",
  },
  {
    name: "Boho",
    href: "/collections/boho",
    image: "/6.webp",
  },
  {
    name: "Heritage",
    href: "/collections/heritage",
    image: "/2.webp",
  },
  {
    name: "Danglers & Studs",
    href: "/category/danglers-studs",
    image: "/8.webp",
  }
];

interface Category {
  name: string;
  href: string;
  image: string;
}

const CategoryCard = ({ name, href, image }: Category) => (
  <Link
    href={href}
    className="group relative flex-shrink-0 w-[150px] h-[200px] rounded-3xl overflow-hidden transition-all duration-300 ease-in-out shadow-lg shadow-black/5 hover:-translate-y-1"
  >
    <img
      src={image}
      alt={name}
      className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-black/20 transition-all duration-300" />
    <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
      <div className="flex justify-between items-end">
        <h3 className="font-medium text-sm w-3/4">{name}</h3>
        <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center flex-shrink-0">
          <ArrowRight className="w-4 h-4 text-black" />
        </div>
      </div>
    </div>
  </Link>
);

export default function ShopByCategories({ categories = defaultCategories }: { categories?: Category[] }) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = useCallback((direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  }, []);

  return (
    <section className="py-24 bg-[--color-section-light]">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-[60px] relative">
        <div className="text-center mb-12">
          <h2 className="text-4xl text-black/80">
            Shop By Categories
          </h2>
        </div>
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-x-4 sm:gap-x-5 pb-6 -mb-6 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' } as React.CSSProperties}
        >
          {categories.map((category) => (
            <CategoryCard key={category.name} {...category} />
          ))}
        </div>
        
        {/* Navigation Buttons */}
        <div className="absolute top-1/2 -translate-y-1/2 -left-3 -right-3 sm:left-0 sm:right-0 flex justify-between items-center pointer-events-none">
           <Button 
              onClick={() => scroll('left')} 
              variant="outline" 
              size="icon" 
              className="rounded-full pointer-events-auto bg-white/60 hover:bg-white shadow-md"
          >
              <ChevronLeft />
          </Button>
          <Button 
              onClick={() => scroll('right')} 
              variant="outline" 
              size="icon" 
              className="rounded-full pointer-events-auto bg-white/60 hover:bg-white shadow-md"
          >
              <ChevronRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
