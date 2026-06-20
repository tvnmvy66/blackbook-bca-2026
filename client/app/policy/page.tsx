import { Metadata } from "next";
import PolicyClientPage from "./policy-client-page";

export const metadata: Metadata = {
  title: "Policies | AMS Jolura",
  description:
    "Read AMS Jolura's Privacy Policy, Shipping, and Terms & Conditions. Learn how we collect, use, and protect your personal information.",
};

export default function PolicyPage() {
  return <PolicyClientPage />;
}
