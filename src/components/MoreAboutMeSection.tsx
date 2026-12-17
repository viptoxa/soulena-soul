import Image from "next/image";
import type { ReactNode } from "react";
import { FlowerIcon } from "@/components/icons/SocialIcons";
import CertificateSlider, { type Certificate } from "@/components/CertificateSlider";

// Canva About palette.
const SLATE = "#3f4c54";
const MAUVE = "#c393a0";
const GOLD = "#c7b96e";

// Her three certificates, in the order of the list above them (2026-12-17).
const CERTIFICATES: Certificate[] = [
  {
    src: "/images/cert-1.jpg",
    title: "RYT-200 Yoga Alliance Registered Yoga Teacher (Hatha Vinyasa)",
    alt: "Hatha Vinyasa Yoga Teacher Training certificate, Yoga Alliance RYT-200",
  },
  {
    src: "/images/cert-2.jpg",
    title: "100-Hour Ashtanga Vinyasa Yoga Teacher Training, Anuttara Yogashala, Rishikesh",
    alt: "Certificate of completion, 100 hours Ashtanga Vinyasa Yoga Teacher Training, Anuttara Yogashala, Rishikesh, India",
  },
  {
    src: "/images/cert-3.jpg",
    title: "30-Hour Sound Therapy Training, Shantika Sound Healing Academy",
    alt: "Sound Therapy Teacher Training certificate from the Shantika Sound Healing Academy",
  },
];

function Quote({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-serif italic leading-snug ${className}`} style={{ color: SLATE }}>
      {children}
    </p>
  );
}

function Credential({ title, icon, children }: { title: string; icon?: boolean; children: ReactNode }) {
  return (
    <div>
      <h3 className="flex items-center font-serif text-[24px] md:text-[28px] uppercase tracking-wide mb-3" style={{ color: SLATE }}>
        {title}
        {icon && <FlowerIcon className="ml-5 w-8 h-8 shrink-0" style={{ color: GOLD }} />}
      </h3>
      <ul className="space-y-2 text-brand-charcoal/80 text-[16px] md:text-[17px] leading-relaxed">{children}</ul>
    </div>
  );
}

export default function MoreAboutMeSection() {
  return (
    <section className="bg-brand-cream overflow-hidden">
      {/* ───────── Hero: MORE ABOUT ME ───────── */}
      <div className="relative mx-auto max-w-[1200px] px-4 pt-12 md:pt-20 pb-12 md:pb-16">
        {/* Inversion cut-out — raised high on the right */}
        <div className="pointer-events-none hidden md:block absolute right-2 top-2 w-[24%] max-w-[300px] aspect-[1102/2326]">
          <Image
            src="/images/about-inversion.png"
            alt="Soulena in a forearm-stand inversion"
            fill
            sizes="300px"
            className="object-contain"
          />
          {/* "A bit bigger" (2026-12-17): w-7 to w-9, the size of the
              flower she pointed to by Gentle Words. */}
          <FlowerIcon className="absolute -left-9 top-7 w-9 h-9" style={{ color: GOLD }} />
        </div>

        {/* Heading — the script line rides up into the serif one, tilted and
            slightly transparent, the way she marked it up (2026-09-07). The
            negative margin is what creates the overlap; the rotation pivots on
            the left so the tail lifts rather than the whole line sliding. */}
        <div className="relative mb-6 md:mb-10">
          <h1 className="font-serif text-4xl md:text-6xl uppercase tracking-wide leading-none" style={{ color: SLATE }}>
            More About Me
          </h1>
          {/* The inner span is inline-block on purpose: rotating the full-width
              block pivots a 1100px box and throws the line far off. Hugging the
              text keeps the tilt to the words themselves. */}
          <span className="relative -mt-4 ml-5 block md:-mt-7 md:ml-12">
            <span
              className="inline-block origin-left -rotate-[2.5deg] leading-[0.9] text-[52px] opacity-80 md:text-[80px]"
              style={{ fontFamily: "var(--font-script)", color: MAUVE }}
            >
              Soulena Soul
            </span>
          </span>
        </div>

        {/* Quote + body, kept clear of the photo */}
        <div className="md:pr-[27%]">
          <div className="grid md:grid-cols-[1.35fr_1fr] gap-6 md:gap-10 items-start">
            <Quote className="text-[26px] md:text-[36px]">
              &ldquo;I strongly believe that staying active, mobile, and flexible is one of the keys to
              long-term health and longevity.&rdquo;
            </Quote>
            <div className="space-y-4 text-brand-charcoal/80 leading-relaxed">
              <p>
                Nowadays, our lifestyle tends to become more sedentary and disconnected from movement,
                nature, and even our own bodies.
              </p>
              <p>
                Alongside teaching yoga and movement, I also continue working in the healthcare field as a{" "}
                <strong className="font-semibold italic" style={{ color: SLATE }}>pharmacist</strong> — a
                background that has deeply shaped the way I view movement, health, and long-term well-being.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile photo */}
        <div className="md:hidden relative mt-10 mx-auto w-[62%] max-w-[240px] aspect-[1102/2326]">
          <Image src="/images/about-inversion.png" alt="" fill sizes="240px" className="object-contain" />
        </div>
      </div>

      {/* ───────── Field of interest ───────── */}
      <div className="mx-auto max-w-[1150px] px-4 py-10 md:py-16 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="order-2 md:order-1 relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-[0_18px_50px_-24px_rgba(60,52,40,0.4)]">
          <Image
            src="/images/about-crow.jpg"
            alt="Soulena in crow pose on a deck by the pool"
            fill
            sizes="(min-width: 768px) 48vw, 90vw"
            className="object-cover"
          />
        </div>
        <div className="order-1 md:order-2 space-y-5">
          <Quote className="text-2xl md:text-[32px]">
            &ldquo;My field of interest goes beyond yoga alone.&rdquo;
          </Quote>
          <p className="text-brand-charcoal/80 leading-relaxed">
            I&apos;m also deeply interested in mobility training, calisthenics, animal flow, strength
            training, and mindful movement practices — elements I hope to gradually bring into my classes in
            the future. I want my students to have more ways to explore movement, build body awareness, and
            create a stronger connection with themselves in a supportive and enjoyable way.
          </p>
          <div className="pt-2 text-right">
            <Quote className="text-2xl md:text-[32px]">
              &ldquo;To me, discipline is also a form of self-love.&rdquo;
            </Quote>
            <p className="text-brand-charcoal/70 mt-2 leading-relaxed">
              Not punishment — but a gentle commitment to taking care of yourself consistently.
            </p>
          </div>
        </div>
      </div>

      {/* ───────── Credentials ───────── */}
      <div className="mx-auto max-w-[1150px] px-4 pt-10 md:pt-16 pb-16 md:pb-24 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="space-y-8">
          <Credential title="Teaching Experience" icon>
            <li>• 100+ yoga classes taught</li>
            <li>• Classes designed for all levels: beginner – intermediate</li>
          </Credential>
          {/* Her wording of 2026-12-17, with the Rishikesh course added. */}
          <Credential title="Certifications">
            <li>• RYT-200 Yoga Alliance Registered Yoga Teacher (Hatha Vinyasa)</li>
            <li>
              • 100-Hour Ashtanga Vinyasa Yoga Teacher Training
              <span className="block pl-3 text-[15px] italic text-brand-charcoal/60 md:text-[16px]">
                Anuttara Yogashala, Rishikesh, India
              </span>
            </li>
            <li>• 30-Hour Sound Therapy Training Certificate</li>
          </Credential>
          <CertificateSlider certificates={CERTIFICATES} />
          <Credential title="My Other Teaching Locations">
            <li>
              <strong className="font-medium" style={{ color: SLATE }}>Mandarava Resort &amp; Spa, Phuket</strong>
              <br />— hospitality &amp; wellness collaboration
            </li>
            <li className="pt-1">
              <strong className="font-medium" style={{ color: SLATE }}>A Blanket &amp; A Pillow Café, Phuket</strong>
              <br />— a nice &amp; lovely space by the sea with beautiful scenery
              <br />— seasonal classes during Phuket high season: NOV – MAR
            </li>
          </Credential>
        </div>
        <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-[0_18px_50px_-24px_rgba(60,52,40,0.4)]">
          <Image
            src="/images/about-meditation.jpg"
            alt="Soulena meditating in her teaching space"
            fill
            sizes="(min-width: 768px) 48vw, 90vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
