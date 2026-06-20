"use client"

import Footer from "@/components/footer";
import AutoCarousel from "../components/AutoCarousel";
import ShopByCategories from "../components/ShopByCategories";
import HomePage from "../components/home-page";

export default function Home() {
  
  return (
    <div className="w-full" >
      <AutoCarousel />
      <ShopByCategories />
      <HomePage />
      <Footer />
    </div>
  );
}
