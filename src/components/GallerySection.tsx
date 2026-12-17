import { SECTION_IDS } from "@/lib/constants";
import AboutGallery from "./AboutGallery";

/*
 * Her photos for this block. The alt text is deliberately generic: she sent
 * them without captions, and a wrong specific description is worse for a
 * screen reader than an honest general one.
 *
 * The count matters. AboutGallery deals these round-robin into three columns
 * and steps every column together, so with twenty they split 7 / 7 / 6 and the
 * short column ran out a step early and looped back to its own first photo —
 * which is the repeat Soulena spotted on 2026-09-11, same picture in the same
 * column on the first dot and the last. Twenty-one makes it 7 / 7 / 7 and it
 * is gone. Keep this list a multiple of three (27 since 2026-12-17).
 *
 * -21 sits well away from -01 on purpose. It is IMG_7278, the frame either
 * side of -01's IMG_7279 (same trees, same view), and next to it they would
 * have shared a set looking like a mistake. It was last until the six India
 * photos (-22 to -27) joined after it on 2026-12-17.
 */
const GALLERY_IMAGES = [
  { src: "/images/about-gal-v3-01.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-02.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-03.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-04.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-05.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-06.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-07.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-08.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-09.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-10.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-11.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-12.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-13.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-14.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-15.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-16.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-17.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-18.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-19.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-20.jpg", alt: "Soulena teaching in Phuket" },
  { src: "/images/about-gal-v3-21.jpg", alt: "Soulena teaching in Phuket" },
  /* Six more from her Drive (2026-12-17), most from her teacher training in
     Rishikesh. Twenty-seven keeps the list a multiple of three. Not in her
     IMG_001-006 order: the two shots in the same studio (blue curtains) go to
     different rows so they never stand side by side. */
  { src: "/images/about-gal-v3-22.jpg", alt: "Soulena practising yoga in a group by a pool" },
  { src: "/images/about-gal-v3-23.jpg", alt: "An adjustment during Soulena's teacher training in Rishikesh, India" },
  { src: "/images/about-gal-v3-24.jpg", alt: "Soulena in meditation by the Ganges in Rishikesh, India" },
  { src: "/images/about-gal-v3-25.jpg", alt: "Soulena in a backbend in the training studio in Rishikesh, India" },
  { src: "/images/about-gal-v3-26.jpg", alt: "Course books and a marigold offering from Soulena's training in Rishikesh, India" },
  { src: "/images/about-gal-v3-27.jpg", alt: "A practice above the hills of Rishikesh, India" },
];

export default function GallerySection() {
  return (
    <section id={SECTION_IDS.gallery} className="px-4 pb-10 pt-2 md:pb-16 bg-brand-cream">
      <div className="mx-auto max-w-[1120px]">
        <AboutGallery images={GALLERY_IMAGES} />
      </div>
    </section>
  );
}
