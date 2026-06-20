import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

interface Slide {
  id: number;
  imageDesktop: string;
  imageMobile: string;
  headline?: string;
  subtext?: string;
  cta?: string;
  ctaLink?: string;
}

const slides: Slide[] = [
  {
    id: 1,
    imageDesktop: "https://amsjulora.in/slideshow/slideshow1.png",
    imageMobile: "https://amsjulora.in/slideshow/slideshow1.png",
  },
  {
    id: 2,
    imageDesktop: "/bg1.png",
    imageMobile: "/m-bg1.png",
    headline: "Elevate Your Everyday Elegance ",
    subtext: "Timeless Jhumkas crafted to celebrate tradition with every sparkle.",
    cta: "Shop Jhumkas",
    ctaLink: "/category/jhumkas",
  },
  {
    id: 3,
    imageDesktop: "/bg3.png",
    imageMobile: "/m-bg3.png",
    headline: "The Art of Adornment",
    subtext: "Classic Studs crafted to add subtle elegance to every look.",
    cta: "Browse Studs",
    ctaLink: "/category/studs",
  },
];

const Slideshow = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  const goToPrevious = useCallback(() => {
    const newIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex = currentIndex === slides.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  useEffect(() => {
    const interval = setInterval(() => {
      goToNext();
    }, 7000); 

    return () => clearInterval(interval);
  }, [goToNext]);

  const currentSlide = slides[currentIndex];

  return (
    <div className="relative h-[60vh] lg:h-[90vh] w-full overflow-hidden bg-[--color-base-bg]">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Desktop Image */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms] ease-out hidden md:block"
            style={{
              backgroundImage: `url(${slide.imageDesktop})`,
              transform: index === currentIndex ? "scale(1.05)" : "scale(1)",
            }}
          />
          {/* Mobile Image */}
          <div
            className="absolute inset-0 bg-cover bg-center block md:hidden"
            style={{
              backgroundImage: `url(${slide.imageMobile})`,
            }}
          />
          {/* Overlays */}
          <div className="absolute inset-0 bg-black/10 hidden md:block" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end md:justify-center h-full text-center md:text-left px-8 pb-16 md:pb-0 md:px-16 lg:px-24">
        <div className="transition-all duration-700 ease-out max-w-md mx-auto md:mx-0 md:max-w-2xl" style={{ transform: 'translateY(0)' }}>
          <h1 className="hidden md:block text-3xl md:text-5xl lg:text-6xl font-serif text-black mb-4 leading-tight">
            {currentSlide.headline}
          </h1>
          <p className="hidden md:block text-base md:text-xl text-black/80 mb-8">
            {currentSlide.subtext}
          </p>
          <Button
            asChild
            className="bg-[#C8A2C8] text-white rounded-full px-8 py-6 text-base font-medium hover:bg-[#9F6BA0] transition-all duration-300 ease-in-out transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
          >
            {currentSlide.ctaLink && currentSlide.cta ? (
              <Link href={currentSlide.ctaLink}>
                {currentSlide.cta}
              </Link>
            ) : null}
          </Button>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute inset-y-0 left-0 right-0 z-20 flex items-center justify-between px-4 pointer-events-none">
        <button
          onClick={goToPrevious}
          className="pointer-events-auto p-2 rounded-full bg-white/50 hover:bg-white/80 transition-colors duration-300 -translate-x-2"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6 text-[#453616]" />
        </button>
        <button
          onClick={goToNext}
          className="pointer-events-auto p-2 rounded-full bg-white/50 hover:bg-white/80 transition-colors duration-300 translate-x-2"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6 text-[#453616]" />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ease-in-out ${
              index === currentIndex ? "w-6 bg-white" : "w-2 bg-white/60 hover:bg-white"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Slideshow;

