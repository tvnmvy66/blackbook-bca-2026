// components/skeletons/SkeletonProductGallery.tsx
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonProductGallery() {
  return (
    <div className="w-full">
      {/* Main image */}
      <div className="bg-white border rounded-lg p-6 flex items-center justify-center min-h-[420px]">
        <Skeleton className="h-80 w-[280px]" />
      </div>

      {/* Thumbnails */}
      <div className="mt-4 flex gap-3 px-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton
            key={i}
            className="w-20 h-20 rounded border"
          />
        ))}
      </div>
    </div>
  );
}
