"use client";

import { SignIn, useAuth } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const { isSignedIn, getToken } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    if (!isSignedIn) {
      setLoading(false);
      return;
    }

    async function adminCheck() {
      try {
        const token = await getToken();

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/admin/protected`,
          {
            headers: {
              authorization: `Bearer ${token}`,
            },
          }
        );
        const data: any = await res.json()
        console.log(data)
        if (!res.ok) {
          setIsAdmin(false)
          return;
        }

        if (data.success) {
          setIsAdmin(true)
        }

      } catch (err) {
        console.error("Admin check failed:", err);
        router.replace("/");
      } finally {
        setLoading(false);
      }
    }

    adminCheck();
  }, [isSignedIn, getToken, router]);

  // 🔄 Loading state
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Checking admin access...
      </div>
    );
  }

  // 🔐 Not signed in
  if (!isSignedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50">
        <SignIn routing="hash" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50">
        <div>Admin Access failed...</div>
      </div>
    );
  }

  // ✅ Admin verified
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans px-4">
      {/* Title */}
      <h1 className="mb-12 sm:mb-20 text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 animate-fade-in text-center">
        Ams Julora
      </h1>

      {/* Cards */}
      <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 w-full max-w-6xl">

        {/* Products */}
        <div
          className="
        group
        w-full sm:w-1/2
        h-40 sm:h-[40vh]
        rounded-2xl
        bg-linear-to-br from-gray-300 to-amber-400
        shadow-lg
        flex items-center justify-center
        text-2xl sm:text-4xl font-bold text-zinc-900
        cursor-pointer
        transition-all duration-300 ease-out
        hover:scale-105 hover:shadow-2xl
        animate-slide-up
      "
          onClick={() => router.push("/products")}
        >
          <span className="transition-transform duration-300 group-hover:-translate-y-1">
            Products
          </span>
        </div>

        {/* Orders */}
        <div
          className="
        group
        w-full sm:w-1/2
        h-40 sm:h-[40vh]
        rounded-2xl
        bg-linear-to-br from-gray-300 to-indigo-400
        shadow-lg
        flex items-center justify-center
        text-2xl sm:text-4xl font-bold text-zinc-900
        cursor-pointer
        transition-all duration-300 ease-out
        hover:scale-105 hover:shadow-2xl
        animate-slide-up sm:delay-150
      "
          onClick={() => router.push("/orders")}
        >
          <span className="transition-transform duration-300 group-hover:-translate-y-1">
            Orders
          </span>
        </div>

      </div>
    </div>


  );
}
