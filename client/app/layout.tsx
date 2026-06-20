import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Poppins, Cormorant_Garamond, Alex_Brush } from "next/font/google";
import { ClerkProvider } from '@clerk/nextjs'
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar";
import { Toaster } from "@/components/ui/sonner"
import Header from "@/components/header";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins"
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-cormorant"
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-logo",
});

export const metadata: Metadata = {
  title: "AMS Julora",
  description: "a imitation jewellery e-commerce website for brand named amsjulora",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${cormorant.variable} ${alexBrush.variable} overflow-x-hidden`}>
        <ClerkProvider signInForceRedirectUrl="/myaccount" signUpForceRedirectUrl="/myaccount">
          <SidebarProvider defaultOpen={false} >
            <AppSidebar />
            <SidebarInset>
              <Header />
              <main className="pb-16 md:pb-0">
                {children}
              </main>
            </SidebarInset>
            <Toaster />
          </SidebarProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
