import Image from "next/image";
import { SITE, SECTION_IDS } from "@/lib/constants";
import LocationMap from "@/components/LocationMap";
import {
  WhatsAppIcon,
  MailIcon,
  InstagramIcon,
  ThreadsIcon,
} from "@/components/icons/SocialIcons";

// Canva page 9 keeps this page deliberately minimal: a large Playfair heading
// in the desaturated slate blue-grey used across the site, over plain links.
const SLATE = "#3f4c54";

const CHANNELS = [
  {
    label: "WhatsApp",
    href: SITE.whatsappUrl,
    display: SITE.phoneDisplay,
    external: true,
    Icon: WhatsAppIcon,
  },
  {
    label: "Email",
    href: `mailto:${SITE.email}`,
    display: SITE.email,
    external: false,
    Icon: MailIcon,
  },
  {
    label: "Instagram",
    href: SITE.instagram,
    display: SITE.instagramHandle,
    external: true,
    Icon: InstagramIcon,
  },
  {
    label: "Threads",
    href: SITE.threads,
    display: SITE.instagramHandle,
    external: true,
    Icon: ThreadsIcon,
  },
];

/** Contact page: heading, then the channels, then the map. */
export default function ContactMapSection() {
  return (
    <section
      id={SECTION_IDS.contact}
      className="bg-brand-cream px-4 pt-14 pb-16 md:pt-20 md:pb-24"
      style={{ color: SLATE }}
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Her round photo (the one Anton took on the beach) and a line of
            welcome, so the page "won't feel too empty" (2026-12-17). Her draft
            put the photo above the heading on a phone and beside the contacts
            on a computer, with her handwriting next to it on the computer only. */}
        <div className="relative mx-auto mb-6 h-36 w-36 overflow-hidden rounded-full shadow-[0_14px_34px_-16px_rgba(60,52,40,0.5)] md:hidden">
          <Image
            src="/images/contact-portrait.jpg"
            alt="Soulena smiling on the beach"
            fill
            sizes="144px"
            className="object-cover"
          />
        </div>

        <div className="md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10 lg:gap-6">
          <div>
            <h1 className="text-center font-serif text-[32px] uppercase leading-none md:text-[44px]">
              Contact
            </h1>
            <p className="mx-auto mt-4 max-w-[34rem] text-center text-[15px] leading-relaxed opacity-80 md:mt-5 md:text-[17px]">
              I&apos;d love to hear from you — whether you have a question, want to book a class, or just
              want to say hello.
            </p>

            {/* These used to sit under the beach list inside the map block; Soulena
                asked for them directly under the heading (2026-09-07), which is
                also where a visitor looks first for a way to reach her. The e-mail
                address is far wider than the other three, so one per line below sm
                keeps the row from breaking 1 / 2 / 1. */}
            {/* Four outlined boxes rather than a plain row — "I think having four
                items in a box like this would work perfectly" (2026-09-09). */}
            <ul className="mx-auto mt-8 grid max-w-[760px] gap-3 sm:grid-cols-2 md:mt-10 md:gap-4">
              {CHANNELS.map(({ label, href, display, external, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-center gap-3 rounded-2xl border border-brand-olive/30 px-4 py-4 text-brand-charcoal transition-colors hover:border-brand-olive hover:bg-brand-olive/5"
                  >
                    <Icon className="h-[22px] w-[22px] shrink-0" aria-hidden="true" />
                    <span className="sr-only">{label}: </span>
                    <span className="text-[14px] opacity-80 transition-opacity group-hover:opacity-100">
                      {display}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <div className="relative h-44 w-44 shrink-0 overflow-hidden rounded-full shadow-[0_18px_40px_-18px_rgba(60,52,40,0.55)] lg:h-52 lg:w-52">
              <Image
                src="/images/contact-portrait.jpg"
                alt="Soulena smiling on the beach"
                fill
                sizes="208px"
                className="object-cover"
              />
            </div>
            <Image
              src="/images/contact-handwriting.png"
              alt="Handwritten: Whatever brings you here, I'm happy you found me. Soulena"
              width={640}
              height={266}
              sizes="220px"
              className="hidden w-[220px] translate-y-10 -rotate-3 lg:block"
            />
          </div>
        </div>

        <div id={SECTION_IDS.location} className="mt-12 md:mt-16">
          <LocationMap />
        </div>
      </div>
    </section>
  );
}
