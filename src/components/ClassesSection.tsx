import Image from "next/image";
import Link from "next/link";
import { SECTION_IDS, ROUTES } from "@/lib/constants";
import { ArrowRightIcon } from "@/components/icons/SocialIcons";

type ClassCard = {
  title: string;
  subtitle?: string;
  image: string;
  position?: string;
  href: string;
};

const CLASS_CARDS: ClassCard[] = [
  {
    title: "Weekend Beach Yoga & Movement",
    subtitle: "Group classes by the sea",
    image: "/images/card-beach.jpg",
    position: "object-center",
    href: ROUTES.classes,
  },
  {
    title: "Private Class",
    subtitle: "Anywhere, anytime — at your favourite place",
    image: "/images/card-private.jpg",
    position: "object-[center_30%]",
    href: ROUTES.classes,
  },
  {
    title: "Hotel & Wellness Event",
    subtitle: "Groups, retreats & resorts",
    image: "/images/card-event.jpg",
    position: "object-center",
    href: ROUTES.classes,
  },
  {
    title: "Soul & Sound Sanctuary",
    subtitle: "A curated private experience",
    image: "/images/card-sanctuary.jpg",
    position: "object-center",
    href: ROUTES.sanctuary,
  },
];

export default function ClassesSection() {
  return (
    <section id={SECTION_IDS.classes} className="py-14 md:py-20 px-4 bg-brand-olive/10">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center mb-10 md:mb-12">
          {/* A step up from the 27px the other mobile section headings use —
              she asked for this one specifically to read larger on a phone. */}
          {/* "Join me on the mat", in caps: "a little more playful, not too
              formal" (2026-12-17). It was "Join My Classes". The longer line
              needs 8vw below 390px or "MAT" wraps alone on a 360px phone. */}
          <h2 className="font-serif text-[min(31px,8vw)] md:text-4xl text-brand-charcoal uppercase tracking-wider text-balance">
            Join Me on the Mat
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {CLASS_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl shadow-sm block"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className={`object-cover transition duration-500 group-hover:scale-105 group-hover:brightness-110 ${card.position ?? "object-center"}`}
              />
              {/* Legibility gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2d2a26]/85 via-[#2d2a26]/25 to-transparent" />

              {/* Overlaid content */}
              <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col items-start gap-3 text-white">
                <div>
                  <h3 className="font-serif text-xl leading-snug drop-shadow-sm">{card.title}</h3>
                  {card.subtitle && (
                    <p className="text-[13px] text-white/80 mt-1 leading-snug">{card.subtitle}</p>
                  )}
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-brand-charcoal">
                  Learn More
                  <ArrowRightIcon className="h-2.5 w-[22px] shrink-0" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
