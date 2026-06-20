"use client";

import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarMenuSub,
    SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { Home, User, X, ShoppingCart, Package, ChevronDown, ScrollText } from "lucide-react";
import Image from "next/image";
import { useUser, useClerk } from '@clerk/nextjs'
import { useSidebar } from "@/components/ui/sidebar";
import { useRouter } from "next/navigation";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible"

export function AppSidebar() {
    const { isSignedIn } = useUser()
    const { toggleSidebar } = useSidebar();
    const router = useRouter();
    const { signOut } = useClerk();

    const handleLogout = async () => {
        await signOut();
        localStorage.removeItem("userInfo")
    };

    return (
        <Sidebar className="z-20">
            <SidebarHeader className="flex items-center justify-center bg-[#F4EBE2] ">
                <div className='flex items-center justify-between w-full px-4'>
                    <div className="flex flex-col items-center justify-center">
                        <Image
                            src="/logo.png"
                            alt="logo of ams julora"
                            width={40}
                            height={28}
                        />
                        <p className='font-serif font-semibold italic text-lg'>Ams Julora</p>
                    </div>
                    <div className="bg-gray-200 rounded-full w-7 h-7 flex items-center justify-center">
                        <X onClick={() => toggleSidebar()} color="gray" />
                    </div>
                </div>

            </SidebarHeader>

            <SidebarContent className="bg-[#F4EBE2]">
                <SidebarGroup>
                    <SidebarGroupLabel>Menu</SidebarGroupLabel>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton onClick={() => { router.push("/"); toggleSidebar() }}>
                                <Home className="mr-2 h-4 w-4" />
                                <span>Home</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuButton onClick={() => { router.push("/myaccount"); toggleSidebar() }}>
                                <User className="mr-2 h-4 w-4" />
                                <span>My Account</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuButton onClick={() => { router.push("/checkout"); toggleSidebar() }}>
                                <ShoppingCart className="mr-2 h-4 w-4" />
                                <span>Checkout</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuButton onClick={() => { router.push("/orders"); toggleSidebar() }}>
                                <ScrollText className="mr-2 h-4 w-4" />
                                <span>Orders</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>

                        {/* 🔥 Collapsible Section */}
                        <Collapsible >
                            <SidebarMenuItem>
                                <CollapsibleTrigger asChild>
                                    <SidebarMenuButton className="justify-between">
                                        <div className="flex items-center">
                                            <Package className="mr-2 h-4 w-4" />
                                            Earrings
                                        </div>
                                        <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                                    </SidebarMenuButton>
                                </CollapsibleTrigger>

                                <CollapsibleContent>
                                    <SidebarMenuSub>
                                        <SidebarMenuSubItem>
                                            <SidebarMenuButton
                                                onClick={() => {
                                                    router.push("/category/jhumkas")
                                                    toggleSidebar()
                                                }}
                                            >
                                                Jhumkas
                                            </SidebarMenuButton>
                                        </SidebarMenuSubItem>

                                        <SidebarMenuSubItem>
                                            <SidebarMenuButton
                                                onClick={() => {
                                                    router.push("/category/studs")
                                                    toggleSidebar()
                                                }}
                                            >
                                                Studs
                                            </SidebarMenuButton>
                                        </SidebarMenuSubItem>

                                        <SidebarMenuSubItem>
                                            <SidebarMenuButton
                                                onClick={() => {
                                                    router.push("/category/chandbalis")
                                                    toggleSidebar()
                                                }}
                                            >
                                                Chandbalis
                                            </SidebarMenuButton>
                                        </SidebarMenuSubItem>

                                        <SidebarMenuSubItem>
                                            <SidebarMenuButton
                                                onClick={() => {
                                                    router.push("/category/drops")
                                                    toggleSidebar()
                                                }}
                                            >
                                                Drops
                                            </SidebarMenuButton>
                                        </SidebarMenuSubItem>

                                        <SidebarMenuSubItem>
                                            <SidebarMenuButton
                                                onClick={() => {
                                                    router.push("/category/danglers")
                                                    toggleSidebar()
                                                }}
                                            >
                                                Danglers
                                            </SidebarMenuButton>
                                        </SidebarMenuSubItem>
                                    </SidebarMenuSub>
                                </CollapsibleContent>
                            </SidebarMenuItem>
                        </Collapsible>

                        {/* 🔥 collection Section */}
                        <Collapsible >
                            <SidebarMenuItem>
                                <CollapsibleTrigger asChild>
                                    <SidebarMenuButton className="justify-between">
                                        <div className="flex items-center">
                                            <Package className="mr-2 h-4 w-4" />
                                            Collections
                                        </div>
                                        <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                                    </SidebarMenuButton>
                                </CollapsibleTrigger>

                                <CollapsibleContent>
                                    <SidebarMenuSub>
                                        <SidebarMenuSubItem>
                                            <SidebarMenuButton
                                                onClick={() => {
                                                    router.push("/collections/boho")
                                                    toggleSidebar()
                                                }}
                                            >
                                                Boho
                                            </SidebarMenuButton>
                                        </SidebarMenuSubItem>
                                    </SidebarMenuSub>
                                </CollapsibleContent>

                                <CollapsibleContent>
                                    <SidebarMenuSub>
                                        <SidebarMenuSubItem>
                                            <SidebarMenuButton
                                                onClick={() => {
                                                    router.push("/collections/heritage")
                                                    toggleSidebar()
                                                }}
                                            >
                                                Heritage
                                            </SidebarMenuButton>
                                        </SidebarMenuSubItem>
                                    </SidebarMenuSub>
                                </CollapsibleContent>
                            </SidebarMenuItem>
                        </Collapsible>

                        {/* 🔥 Combos Section */}
                        <Collapsible >
                            <SidebarMenuItem>
                                <CollapsibleTrigger asChild>
                                    <SidebarMenuButton className="justify-between">
                                        <div className="flex items-center">
                                            <Package className="mr-2 h-4 w-4" />
                                            Combos
                                        </div>
                                        <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                                    </SidebarMenuButton>
                                </CollapsibleTrigger>

                                <CollapsibleContent>
                                    <SidebarMenuSub>
                                        <SidebarMenuSubItem>
                                            <SidebarMenuButton
                                                onClick={() => {
                                                    router.push("/category/danglers-studs-combo")
                                                    toggleSidebar()
                                                }}
                                            >
                                                Danglers & Studs
                                            </SidebarMenuButton>
                                        </SidebarMenuSubItem>
                                    </SidebarMenuSub>
                                </CollapsibleContent>
                            </SidebarMenuItem>
                        </Collapsible>
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="bg-[#F4EBE2]">
                <button
                    onClick={() => {
                        if (isSignedIn) {
                            handleLogout();
                        } else {
                            router.push("/myaccount");
                            toggleSidebar();
                        }
                    }}
                    className="w-full bg-black text-white p-2 rounded-lg flex justify-center items-center"
                >
                    {isSignedIn ? "Sign Out" : "Sign In"}
                </button>
            </SidebarFooter>
        </Sidebar>
    );
}
