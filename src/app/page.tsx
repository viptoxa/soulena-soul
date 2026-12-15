import type { Metadata } from "next";
import HeroSlider from "@/components/HeroSlider";
import AboutSection from "@/components/AboutSection";
import ClassesSection from "@/components/ClassesSection";
import MeetInstructorSection from "@/components/MeetInstructorSection";
import GlimpseGallery from "@/components/GlimpseGallery";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <HeroSlider />
      <AboutSection />
      <ClassesSection />
      <MeetInstructorSection />
      <GlimpseGallery />
    </>
  );
}
