
"use client";

import React, { useState } from "react";
import { Instagram, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const popularTags = ["Jhumkas", "Chandbalis", "Kundan", "Pearl", "Bridal", "Party Wear"];
const exploreLinks = [
  { name: "Track Order", href: "https://bluedart.com/tracking" },
  { name: "Contact Us", href: "/contact" },
  { name: "About Us", href: "/about" },
];
const legalLinks = [
  { name: "Privacy Policy", href: "/policy" },
  { name: "Shipping Policy", href: "/policy" },
  { name: "Terms & Conditions", href: "/policy" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setEmail("");
  }

  return (
    <footer className="bg-[#3C2A4D] text-[#F3EAF7]">
      <div className="max-w-[1200px] mx-auto px-5 lg:px-[60px] pt-[90px] pb-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 lg:gap-x-[60px]">
          
          {/* Col 1: Brand & Newsletter */}
          <div className="flex flex-col">
            <Image src="/logo.png" alt="AMS Julora" width={60} height={50} />
            <p className="text-[15px] text-[#F3EAF7]/80 mt-3 max-w-xs">
              Handcrafted jewellery with elegance.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 relative max-w-sm">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-[46px] rounded-full border-0 bg-white/20 px-4.5 pr-28 text-sm placeholder-[#F3EAF7]/70 focus:outline-none focus:ring-2 focus:ring-[#EBDCF3]/50"
              />
              <button
                type="submit"
                disabled={submitted}
                className="absolute right-1 top-1 bottom-1 rounded-full bg-[#C8A2C8] text-white px-6 text-sm font-medium transition-all hover:bg-[#9F6BA0] hover:-translate-y-0.5 disabled:bg-gray-400"
              >
                {submitted ? "✓" : "Join"}
              </button>
            </form>
          </div>

          {/* Col 2: Explore */}
          <div>
            <h4 className="text-base font-semibold text-[#F3EAF7] mb-[18px]">Explore</h4>
            <ul className="space-y-2.5">
              {exploreLinks.map(link => (
                <li key={link.name}><a href={link.href} className="text-sm text-[#F3EAF7]/80 hover:text-[#EBDCF3] transition-colors">{link.name}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 3: Legal */}
          <div>
            <h4 className="text-base font-semibold text-[#F3EAF7] mb-[18px]">Legal</h4>
            <ul className="space-y-2.5">
              {legalLinks.map(link => (
                <li key={link.name}><Link href={link.href} className="text-sm text-[#F3EAF7]/80 hover:text-[#EBDCF3] transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Col 4: Popular Tags */}
          <div>
            <h4 className="text-base font-semibold text-[#F3EAF7] mb-[18px]">Popular</h4>
            <div className="flex flex-wrap gap-2.5">
              {popularTags.map((tag) => (
                <a key={tag} href={`/tags/${tag.toLowerCase()}`} className="px-3.5 py-1.5 rounded-full bg-[#F3EAF7]/20 text-xs text-[#F3EAF7] transition-colors hover:bg-[#F3EAF7]/40 hover:text-[#EBDCF3]">
                  {tag}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-5 border-t border-white/20 flex flex-col-reverse sm:flex-row items-center justify-between gap-6">
          <p className="text-sm text-[#F3EAF7]/70">
            © {new Date().getFullYear()} AMS Julora. All rights reserved.
          </p>
          <div className="flex gap-5">
            <a href="https://www.instagram.com/amsjulora.jewels" aria-label="Instagram" className="text-[#F3EAF7]/80 hover:text-[#EBDCF3] transition-colors">
              <Instagram size={20} />
            </a>
            <a href="mailto:amsjulora44@gmail.com" aria-label="Email" className="text-[#F3EAF7]/80 hover:text-[#EBDCF3] transition-colors">
              <Mail size={20} />
            </a>
            <a href="tel:+919930566211" aria-label="Phone" className="text-[#F3EAF7]/80 hover:text-[#EBDCF3] transition-colors">
              <Phone size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
