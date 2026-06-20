// components/ProductGallery.tsx
"use client";

import React, { useState, useEffect } from "react";

export default function ProductGallery({ primaryImage, secondaryImages = [] }: { primaryImage: string; secondaryImages: string[] }) {
  // Combine primary and secondary images for the thumbnail gallery
  const allImages = [primaryImage, ...secondaryImages];
  
  // State to track the currently displayed main image
  const [selectedImage, setSelectedImage] = useState(primaryImage);

  // Effect to reset the selected image if the product changes
  useEffect(() => {
    setSelectedImage(primaryImage);
  }, [primaryImage]);

  return (
    <div className="w-full">
      {/* Main Image Display */}
      <div className="bg-white border rounded-lg p-6 flex items-center justify-center overflow-hidden" style={{ minHeight: 420 }}>
        <img
          src={selectedImage}
          alt="Main product image"
          className="max-h-[520px] object-contain transition-transform duration-700 ease-in-out hover:scale-105"
        />
      </div>

      {/* Thumbnail Gallery */}
      <div className="mt-4 flex gap-3 overflow-x-auto px-4 py-1">
        {allImages.map((src, i) => (
          <button
            key={i}
            onClick={() => setSelectedImage(src)}
            className={`shrink-0 w-20 h-20 rounded border transition-all ${src === selectedImage ? "ring-2 ring-purple-500" : "opacity-80 hover:opacity-100"}`}
          >
            <img src={src} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover rounded" />
          </button>
        ))}
      </div>
    </div>
  );
}
