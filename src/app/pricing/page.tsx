import type { Metadata } from "next";
import PricingSection from "@/components/PricingSection";
import PoliciesSection from "@/components/PoliciesSection";

export const metadata: Metadata = {
  title: "Pricing & Packages — Soulena Soul | Phuket",
  description:
    "Class packages and prices: beach drop-in from 400 THB, private sessions, duo packs and 1:1 online classes. Pay by card, PromptPay QR, bank transfer or cash.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PricingSection />
      <PoliciesSection />
    </>
  );
}
