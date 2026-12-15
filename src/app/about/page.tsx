import type { Metadata } from "next";
import MoreAboutMeSection from "@/components/MoreAboutMeSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import GallerySection from "@/components/GallerySection";

export const metadata: Metadata = {
  title: "About Soulena — Yoga & Movement Teacher | Phuket, Thailand",
  description:
    "Meet Soulena, a yoga and movement teacher in Phuket: her teaching experience, certifications, the places she teaches, and kind words from her students.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <MoreAboutMeSection />
      <GallerySection />
      <TestimonialsSection />
    </>
  );
}
