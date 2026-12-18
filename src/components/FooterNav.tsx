"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";

/**
 * The footer's centred menu with a "|" between the items, which she thought
 * would read as more polished than the underlined left-aligned row
 * (2026-09-09).
 *
 * On a phone the row wraps, and a "|" sat at the start of the second line
 * ("| Availability | Sanctuary"). CSS cannot tell which item starts a wrapped
 * line, and a clipping trick does not work on centred rows. So each bar is
 * drawn in the gap to the left of its item, absolutely positioned, which
 * keeps it out of the layout, and a small script hides the bar of every item
 * that starts a line. Hiding it changes no width, so the wrap it was measured
 * on stays the same. The gap is the old one, measured on the live site before
 * the change: 12px, the bar (about 5px), 12px on a phone, 16px, the bar, 16px
 * from md. The same stray bar showed up to 768px, and it also pushed the rows
 * 8px off centre.
 */
export default function FooterNav() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const items = Array.from(nav.querySelectorAll<HTMLElement>("[data-nav-item]"));

    const mark = () => {
      items.forEach((item, i) => {
        const bar = item.querySelector<HTMLElement>("[data-nav-bar]");
        if (!bar) return;
        const startsLine = i > 0 && item.offsetTop > items[i - 1].offsetTop + 1;
        bar.style.visibility = startsLine ? "hidden" : "";
      });
    };

    mark();
    // The nav's width changes with the window; an item's width changes when
    // the web font arrives. Either can move the wrap.
    const observer = new ResizeObserver(mark);
    observer.observe(nav);
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      ref={navRef}
      className="mt-16 flex flex-wrap items-center justify-center gap-x-[29px] gap-y-2 md:mt-28 md:gap-x-[37px]"
    >
      {NAV_LINKS.map((link, i) => (
        <span key={link.href} data-nav-item className="relative text-sm md:text-base">
          {/* The item takes the link's size, so the bar's line matches the
              link's and sits at the same height. */}
          {i > 0 ? (
            <span
              aria-hidden
              data-nav-bar
              className="pointer-events-none absolute right-[calc(100%+14.5px)] top-0 translate-x-1/2 text-sm text-white/40 md:right-[calc(100%+18.5px)] md:text-base"
            >
              |
            </span>
          ) : null}
          <Link
            href={link.href}
            className="text-sm uppercase tracking-wider text-white/90 transition-colors hover:text-white md:text-base"
          >
            {link.label}
          </Link>
        </span>
      ))}
    </nav>
  );
}
