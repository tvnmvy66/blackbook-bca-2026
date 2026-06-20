import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { ClerkProvider } from '@clerk/nextjs'
import { Toaster } from "@/components/ui/sonner"

import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins"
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
      <body className={poppins.variable}>
        <ClerkProvider signInForceRedirectUrl="/" signUpForceRedirectUrl="/">
            {children}
            <Toaster />
        </ClerkProvider>
      </body>
    </html>
  );
}
