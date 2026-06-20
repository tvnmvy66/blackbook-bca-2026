"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Search, User, X, ChevronDown } from "lucide-react";
import CartSystem from "@/components/cart-system";
import WishlistPanel from "@/components/wishlist-panel";
import { cn } from "@/lib/utils";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useRouter, usePathname } from "next/navigation";


const navigationMenu = [
    { href: "/", label: "Home" },
    {
        label: "Earrings",
        items: [
            { href: "/category/jhumkas", label: "Jhumkas" },
            { href: "/category/studs", label: "Studs" },
            { href: "/category/chandbalis", label: "Chandbalis" },
            { href: "/category/drops", label: "Drops" },
            { href: "/category/danglers", label: "Danglers" },
            { href: "/category/danglers-studs-combo", label: "Danglers & Studs Combo" }
        ]
    },
    {
        label: "Bracelets",
        items: [
            { href: "/category/minimal-bracelets", label: "Minimal Bracelets" },
            { href: "/category/charm-bracelets", label: "Charm Bracelets" },
            { href: "/category/layered-bracelets", label: "Layered Bracelets" },
            { href: "/category/cuff-bracelets", label: "Cuff Bracelets" },
            { href: "/category/kids-bracelets", label: "Kids Bracelets" },
            { href: "/category/bangle", label: "Bangle" }
        ]
    },
    {
        label: "Rings",
        items: [
            { href: "/category/minimal-rings", label: "Minimal Rings" },
            { href: "/category/statement-rings", label: "Statement Rings" },
            { href: "/category/stone-rings", label: "Stone Rings" },
            { href: "/category/adjustable-rings", label: "Adjustable Rings" },
        ]
    },
    {
        label: "Necklace",
        items: [
            { href: "/category/traditional-necklace-set", label: "Traditional Necklace Set" },
            { href: "/category/pendant-set", label: "Pendant Set" },
            { href: "/category/choker-set", label: "Choker Set" },
            { href: "/category/pendant", label: "Pendant" },
        ]
    },
    {
        label: "Collections",
        items: [
            { href: "/collections/boho", label: "Boho" },
            { href: "/collections/heritage", label: "Heritage" },
        ]
    }
];


export default function Navbar() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMobileLinkClick = (href: string) => {
    router.push(href);
    toggleMobileMenu();
  };

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-white/20 bg-[#3C2A4D]">
        <div className="mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 max-w-screen-2xl h-20">
          
          {/* Left Section: Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center group select-none">
              <div className="relative h-12 w-12">
                <Image
                  src="/logo.png"
                  alt="AMS Julora logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <h1 
                className="text-4xl text-[#F3EAF7] ml-1"
                style={{ fontFamily: 'var(--font-logo)' }}
              >
                AMS Julora
              </h1>
            </Link>
          </div>

          {/* Right Section: Links, Icons, and Mobile Hamburger */}
          <div className="flex items-center gap-8">
            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-8">
              {navigationMenu.map((item) => (
                item.href ? (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="relative text-[#F3EAF7] font-medium tracking-wide after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-full after:h-[1.5px] after:bg-[#EBDCF3] after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100 hover:text-[#EBDCF3]"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <HoverCard key={item.label} openDelay={200} closeDelay={100}>
                    <HoverCardTrigger asChild>
                      <div className="group flex cursor-pointer items-center gap-1 relative text-[#F3EAF7] font-medium tracking-wide outline-none after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-full after:h-[1.5px] after:bg-[#EBDCF3] after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100 hover:text-[#EBDCF3]">
                        {item.label}
                        <ChevronDown size={16} className="transition-transform duration-200 ease-in-out group-data-[state=open]:rotate-180" />
                      </div>
                    </HoverCardTrigger>
                    <HoverCardContent
                      className="min-w-[200px] w-auto rounded-xl bg-[#3C2A4D] py-3 px-2 shadow-[0_10px_25px_rgba(0,0,0,0.08)] border-none data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:duration-200 data-[side=bottom]:slide-in-from-top-1.5 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=closed]:duration-200 data-[side=bottom]:slide-out-to-top-1.5"
                    >
                      <div className="flex flex-col gap-1">
                        {item.items?.map((subItem) => {
                          const isActive = pathname === subItem.href;
                          return (
                            <Link
                              key={subItem.label}
                              href={subItem.href}
                              className={cn(
                                "rounded-lg px-[18px] py-[10px] text-[15px] font-medium text-[#F3EAF7] transition-all duration-200 ease-in-out hover:bg-[#EBDCF3]/20 hover:text-white",
                                isActive && "font-semibold text-[#EBDCF3]"
                              )}
                            >
                              {subItem.label}
                            </Link>
                          );
                        })}
                      </div>
                    </HoverCardContent>
                  </HoverCard>
                )
              ))}
            </div>

            {/* Icons and Mobile Hamburger */}
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="hidden lg:flex items-center gap-2 sm:gap-4">
                <button
                  className="p-2 rounded-full text-[#F3EAF7] hover:text-[#EBDCF3] hover:bg-white/20 active:scale-95 transition-all duration-300"
                  aria-label="Search"
                >
                  <Search size={22} strokeWidth={1.5} />
                </button>
                <Link
                  href="/myaccount"
                  className="p-2 rounded-full text-[#F3EAF7] hover:text-[#EBDCF3] hover:bg-white/20 active:scale-95 transition-all duration-300"
                  aria-label="My Account"
                >
                  <User size={22} strokeWidth={1.5} />
                </Link>
              </div>
              <WishlistPanel />
              <CartSystem />
              <div className="flex lg:hidden">
                <button
                  onClick={toggleMobileMenu}
                  className="p-2 rounded-full text-[#F3EAF7] hover:bg-white/20 active:scale-95 transition-all duration-300"
                  aria-label="Open menu"
                >
                  <Menu size={24} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed top-0 left-0 h-full w-full bg-[#3C2A4D] z-[60] transition-transform duration-300 ease-in-out lg:hidden",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex justify-between items-center p-4 border-b border-white/20">
          <h2 className="font-serif text-xl italic text-[#F3EAF7]">Menu</h2>
          <button
            onClick={toggleMobileMenu}
            className="p-2 rounded-full text-[#F3EAF7] hover:bg-white/20"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>
        <div className="flex flex-col items-start p-4 space-y-2">
          {navigationMenu.map((item) =>
            item.href ? (
              <Link
                key={item.label}
                href={item.href}
                onClick={toggleMobileMenu}
                className="text-lg w-full p-2 rounded-md font-medium text-[#F3EAF7] hover:bg-[#EBDCF3]/20 transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <Collapsible key={item.label} className="w-full">
                <CollapsibleTrigger className="flex items-center justify-between w-full p-2 rounded-md text-lg font-medium text-[#F3EAF7] hover:bg-[#EBDCF3]/20 transition-colors group">
                  <span>{item.label}</span>
                  <ChevronDown className="h-5 w-5 transition-transform group-data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent className="pl-4 mt-2 space-y-2">
                  {item.items?.map((subItem) => (
                    <button
                      key={subItem.label}
                      onClick={() => handleMobileLinkClick(subItem.href)}
                      className="block w-full text-left p-2 rounded-md text-base font-medium text-[#F3EAF7]/80 hover:bg-[#EBDCF3]/20 hover:text-white"
                    >
                      {subItem.label}
                    </button>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            )
          )}
        </div>
      </div>
    </>
  );
}
