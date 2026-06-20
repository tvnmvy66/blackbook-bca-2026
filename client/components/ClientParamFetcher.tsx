// ams-julora-main/components/ClientParamFetcher.tsx
"use client";

import { useParams } from "next/navigation";
import React from "react";

export default function ClientParamFetcher({ children }: { children: (id: string) => React.ReactNode }) {
  const params = useParams<{ id: string }>();
  const id = params.id;

  if (!id) {
    // Optionally handle loading or error state if id is not immediately available
    // For now, we'll just return null, assuming the parent handles loading states
    return null; 
  }

  return <>{children(id)}</>;
}
