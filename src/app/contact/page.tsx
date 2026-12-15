import type { Metadata } from "next";
import ContactMapSection from "@/components/ContactMapSection";

export const metadata: Metadata = {
  title: "Contact — Soulena Soul | Phuket, Thailand",
  description:
    "Get in touch with Soulena by WhatsApp, email or Instagram. Based in Phuket, teaching at Patong, Kata, Karon, Nai Harn, Kathu and Chalong.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactMapSection />;
}
