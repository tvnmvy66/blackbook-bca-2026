"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useCart } from "@/stores/useCart";
import { useWishlist } from "@/stores/useWishlist";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Menu, Search, X, ChevronDown, Store, Heart, ShoppingBag, User } from "lucide-react";
import Image from "next/image";
import CartSystem from "@/components/cart-system";
import WishlistPanel from "@/components/wishlist-panel";

// ============================================================================
// Constants
// ============================================================================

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
        label: "Collections",
        items: [
            { href: "/collections/boho", label: "Boho" },
            { href: "/collections/heritage", label: "Heritage" },
        ]
    },
    {
        label: "Combos",
        items: [
             { href: "/category/danglers-studs-combo", label: "Danglers & Studs" },
        ]
    }
];

// A hook to ensure a component is mounted on the client before rendering
function useMounted() {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    return mounted;
}

// ============================================================================
// Mobile Navigation Components
// ============================================================================

const MobileTopNav = ({ onMenuOpen }: { onMenuOpen: () => void }) => (
    <header className="fixed top-0 z-40 w-full h-14 bg-[#3C2A4D] border-b border-white/20">
        <div className="mx-auto flex items-center justify-between px-4 h-full">
            <Link href="/" className="flex items-center group select-none">
                <div className="relative h-9 w-9">
                    <Image
                        src="/logo.png"
                        alt="AMS Julora logo"
                        fill
                        className="object-contain"
                    />
                </div>
                <h1 
                    className="text-3xl text-[#F3EAF7] ml-1"
                    style={{ fontFamily: 'var(--font-logo)' }}
                >
                    AMS Julora
                </h1>
            </Link>
            <div className="flex items-center gap-2">
                <button className="p-2 rounded-full text-[#F3EAF7]"><Search size={22} strokeWidth={1.5} /></button>
                <button onClick={onMenuOpen} className="p-2 rounded-full text-[#F3EAF7]"><Menu size={24} /></button>
            </div>
        </div>
    </header>
);

const MobileDrawer = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => (
    <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent side="right" className="w-[85%] max-w-sm bg-white p-0">
            <div className="flex justify-between items-center p-4 border-b">
                <h2 className="font-serif text-xl italic">Menu</h2>
                <button onClick={onClose} className="p-2 rounded-full"><X size={24} /></button>
            </div>
            <div className="p-4">
                {navigationMenu.map((item) =>
                    item.href ? (
                        <Link key={item.label} href={item.href} onClick={onClose} className="block text-lg p-3 rounded-md font-medium text-[#3B2F2F] hover:bg-[#F4ECF7]">
                            {item.label}
                        </Link>
                    ) : (
                        <Collapsible key={item.label} className="w-full">
                            <CollapsibleTrigger className="flex items-center justify-between w-full p-3 rounded-md text-lg font-medium text-[#3B2F2F] hover:bg-[#F4ECF7] group">
                                <span>{item.label}</span>
                                <ChevronDown className="h-5 w-5 transition-transform group-data-[state=open]:rotate-180" />
                            </CollapsibleTrigger>
                            <CollapsibleContent className="pl-6 mt-1 space-y-1">
                                {item.items?.map((subItem) => (
                                    <Link key={subItem.label} href={subItem.href} onClick={onClose} className="block p-2 rounded-md text-base font-medium text-gray-600 hover:bg-[#F4ECF7]">
                                        {subItem.label}
                                    </Link>
                                ))}
                            </CollapsibleContent>
                        </Collapsible>
                    )
                )}
            </div>
        </SheetContent>
    </Sheet>
);

const MobileBottomNav = () => {
    const pathname = usePathname();
    const mounted = useMounted();
    const cartCount = useCart((s) => s.getCount());
    const wishlistCount = useWishlist((s) => s.items.length);

    const bottomNavItems = [
        { href: "/", label: "Shop", icon: Store },
        { id: "wishlist", label: "Wishlist", icon: Heart, count: wishlistCount },
        { id: "cart", label: "Cart", icon: ShoppingBag, count: cartCount },
        { href: "/myaccount", label: "Account", icon: User },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-40 h-16 bg-[#3C2A4D] border-t border-white/20">
            <div className="h-full grid grid-cols-4">
                {bottomNavItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = (item.href === "/" && pathname === "/") || (item.href && item.href !== "/" && pathname.startsWith(item.href));

                    if (item.id === 'wishlist') {
                        return (
                            <div key={item.id} className="flex flex-col items-center justify-center">
                                <WishlistPanel
                                    trigger={
                                        <div className="flex flex-col items-center justify-center gap-1 text-xs font-medium">
                                            <div className="relative">
                                                <Icon size={22} strokeWidth={1.5} className="text-[#F3EAF7]/80" />
                                                {mounted && item.count > 0 && (
                                                    <span className="absolute -top-1 -right-2 flex items-center justify-center w-4 h-4 rounded-full bg-[#9F6BA0] text-white text-[10px]">{item.count}</span>
                                                )}
                                            </div>
                                            <span className="text-[#F3EAF7]/80">{item.label}</span>
                                        </div>
                                    }
                                />
                            </div>
                        );
                    }

                    if (item.id === 'cart') {
                        return (
                            <div key={item.id} className="flex flex-col items-center justify-center">
                                <CartSystem
                                    trigger={
                                        <div className="flex flex-col items-center justify-center gap-1 text-xs font-medium">
                                            <div className="relative">
                                                <Icon size={22} strokeWidth={1.5} className="text-[#F3EAF7]/80" />
                                                {mounted && item.count > 0 && (
                                                    <span className="absolute -top-1 -right-2 flex items-center justify-center w-4 h-4 rounded-full bg-[#9F6BA0] text-white text-[10px]">{item.count}</span>
                                                )}
                                            </div>
                                            <span className="text-[#F3EAF7]/80">{item.label}</span>
                                        </div>
                                    }
                                />
                            </div>
                        );
                    }

                    return (
                        <Link key={item.label} href={item.href!} className="flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors duration-200">
                            <div className="relative">
                                <Icon size={22} strokeWidth={1.5} className={cn(isActive ? "text-white" : "text-[#F3EAF7]/80")} />
                            </div>
                            <span className={cn(isActive ? "text-white" : "text-[#F3EAF7]/80")}>{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
};

// ============================================================================
// Main Mobile Navbar Component
// ============================================================================

export default function MobileNavbar() {
    const [isDrawerOpen, setDrawerOpen] = useState(false);

    return (
        <>
            <MobileTopNav onMenuOpen={() => setDrawerOpen(true)} />
            <MobileDrawer isOpen={isDrawerOpen} onClose={() => setDrawerOpen(false)} />
            <MobileBottomNav />
        </>
    );
}
