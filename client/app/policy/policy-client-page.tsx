"use client";

import Footer from "@/components/footer";
import { Mail, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// ============================================================================
// UI Components
// ============================================================================

const PolicyHero = ({ title }: { title: string }) => (
  <section className="bg-[#F4ECF7] pt-32 pb-24 relative overflow-hidden">
    <div className="absolute top-0 left-0 -translate-x-1/4 w-96 h-96 bg-gradient-to-br from-white to-[#F4ECF7] rounded-full opacity-60" />
    <div className="absolute bottom-0 right-0 translate-x-1/4 w-96 h-96 bg-gradient-to-tl from-white to-[#F4ECF7] rounded-full opacity-60" />
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
      <div className="inline-block bg-white/80 text-xs font-medium text-[#9F6BA0] px-3 py-1 rounded-full mb-4">
        Last Updated: 13 March 2026
      </div>
      <h1 className="text-4xl md:text-5xl font-serif text-[#3B2F2F]">
        {title}
      </h1>
      <p className="text-lg text-[#3B2F2F]/70 mt-4 max-w-2xl mx-auto">
        Your trust is our priority. Here’s everything you need to know about our policies.
      </p>
    </div>
  </section>
);

const PolicySection = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <section className="mb-16">
        <h2 className="text-2xl md:text-3xl font-serif text-[#3B2F2F] mb-4 pb-2 border-b border-gray-100 text-center">{title}</h2>
        <div className="prose prose-lg max-w-none text-[#3B2F2F]/80">
            {children}
        </div>
    </section>
);

const SupportCTA = () => (
    <section className="bg-[#F4ECF7] py-20">
        <div className="max-w-2xl mx-auto text-center px-4">
            <Mail size={40} className="text-[#C8A2C8] mx-auto mb-4" />
            <h3 className="text-3xl font-serif text-[#3B2F2F] mb-3">Still Have Questions?</h3>
            <p className="text-[#3B2F2F]/70 mb-6">
                Our support team is here to help. If you have any questions or concerns about our policies, please don't hesitate to get in touch.
            </p>
            <Button asChild className="bg-gradient-to-r from-[#C8A2C8] to-[#9F6BA0] text-white rounded-full px-8 py-3 font-semibold">
                <Link href="/contact">Contact Support</Link>
            </Button>
        </div>
    </section>
);

const StyledUl = ({ children }: { children: React.ReactNode }) => (
    <ul className="space-y-3 !p-0">
        {children}
    </ul>
);

const StyledLi = ({ children }: { children: React.ReactNode }) => (
    <li className="flex items-start gap-3">
        <CheckCircle2 size={20} className="text-[#C8A2C8] mt-1 flex-shrink-0" />
        <span>{children}</span>
    </li>
);

// ============================================================================
// Main Page Component
// ============================================================================

export default function PolicyClientPage() {
  return (
    <div className="w-full bg-white">
        <PolicyHero title="Our Policies" />

        <main className="-mt-16 relative z-10 mb-20">
            <div className="max-w-4xl mx-auto px-4">
                <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                    
                    <PolicySection title="Privacy Policy">
                        <p>Welcome to <strong>AMS Jolura</strong>. We value your trust and are committed to protecting your personal information. This Policy explains how we collect, use, and protect your information when you visit or shop on our website.</p>
                        <h3 className="text-xl font-semibold !mt-6 !mb-3">Information We Collect</h3>
                        <StyledUl>
                            <StyledLi><strong>Personal Information:</strong> Name, email address, phone number, billing and shipping address.</StyledLi>
                            <StyledLi><strong>Payment Information:</strong> Payments are processed securely through trusted third-party gateways. We do not store card or bank details.</StyledLi>
                            <StyledLi><strong>Order Information:</strong> Products purchased, order history, and delivery details.</StyledLi>
                        </StyledUl>
                        <h3 className="text-xl font-semibold !mt-6 !mb-3">How We Use Your Information</h3>
                        <StyledUl>
                            <StyledLi>Process and deliver your jewellery orders.</StyledLi>
                            <StyledLi>Send order updates, confirmations, and support responses.</StyledLi>
                            <StyledLi>Improve our website, products, and services.</StyledLi>
                            <StyledLi>Send promotional offers (only if you choose to receive them).</StyledLi>
                        </StyledUl>
                    </PolicySection>

                    <PolicySection title="Shipping Policy">
                        <h3 className="text-xl font-semibold !mt-6 !mb-3">Processing Time</h3>
                        <p>All orders are processed within 1-2 business days. Orders are not shipped or delivered on weekends or holidays.</p>
                        <h3 className="text-xl font-semibold !mt-6 !mb-3">Shipping Rates & Delivery Estimates</h3>
                        <StyledUl>
                            <StyledLi><strong>Standard Shipping:</strong> 5-7 business days. Free on all orders.</StyledLi>
                            <StyledLi><strong>Express Shipping:</strong> 2-3 business days. Available for a flat rate of ₹150.</StyledLi>
                        </StyledUl>
                        <p className="!mt-4">Shipment confirmation and tracking number will be sent via email once your order has shipped.</p>
                    </PolicySection>

                    <PolicySection title="Return & Refund Policy">
                        <h3 className="text-xl font-semibold !mt-6 !mb-3">Eligibility for Returns</h3>
                        <StyledUl>
                            <StyledLi>Items must be unused, unworn, and in original condition.</StyledLi>
                            <StyledLi>All original tags, packaging, and invoices must be intact.</StyledLi>
                            <StyledLi>Return requests must be raised within <strong>7 days</strong> of delivery.</StyledLi>
                        </StyledUl>
                        <h3 className="text-xl font-semibold !mt-6 !mb-3">Damaged or Incorrect Products</h3>
                        <p>In the rare event that you receive a damaged or incorrect item, please contact us within 48 hours of delivery with clear photos of the product and packaging. We will arrange for a replacement or a full refund.</p>
                        <h3 className="text-xl font-semibold !mt-6 !mb-3">Refunds</h3>
                        <StyledUl>
                            <StyledLi>Once your return is received and inspected, we will notify you of the approval or rejection of your refund.</StyledLi>
                            <StyledLi>Approved refunds are processed within 5–10 business days to the original payment method.</StyledLi>
                            <StyledLi>Shipping charges (if any) are non-refundable.</StyledLi>
                        </StyledUl>
                    </PolicySection>

                    <PolicySection title="Terms & Conditions">
                        <p>By accessing and using the AMS Jolura website, you agree to comply with and be bound by the following terms and conditions. Please review them carefully.</p>
                        <StyledUl>
                            <StyledLi>All content on this site, including images, text, and designs, is the property of AMS Jolura and protected by copyright law.</StyledLi>
                            <StyledLi>We reserve the right to refuse service or cancel orders at our discretion.</StyledLi>
                            <StyledLi>Prices for our products are subject to change without notice.</StyledLi>
                            <StyledLi>We are not liable for any shipping delays or issues caused by third-party courier services.</StyledLi>
                        </StyledUl>
                    </PolicySection>

                </div>
            </div>
        </main>
        
        <SupportCTA />
        <Footer/>
    </div>
  )
}
