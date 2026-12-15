import type { Metadata } from "next";
import PaymentSection from "@/components/PaymentSection";

export const metadata: Metadata = {
  title: "Payment — Soulena Soul | Phuket",
  description:
    "How to pay for your class with Soulena Soul: Thai QR, credit card, bank transfer or cash on arrival.",
  alternates: { canonical: "/payment" },
};

export default function PaymentPage() {
  return (
    <>
      <PaymentSection />
    </>
  );
}
