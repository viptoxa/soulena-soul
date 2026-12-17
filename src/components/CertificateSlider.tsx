"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

export type Certificate = { src: string; alt: string; title: string };

/**
 * Her certificates, one at a time (2026-12-17): "add these certificate photos
 * for me... maybe you make it to be slide able one by one, any ideas?"
 *
 * A small card under the Certifications list: arrows and dots like the About
 * gallery, a swipe on a phone, and a tap opens the certificate full size so the
 * text can actually be read. The box is square and the scans are contained, not
 * cropped: two are portrait and one is landscape, and a certificate with its
 * edges cut off looks wrong.
 */
export default function CertificateSlider({ certificates }: { certificates: Certificate[] }) {
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const touchX = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = certificates.length;

  const move = useCallback((delta: number) => setAt((i) => (i + delta + count) % count), [count]);

  useEffect(() => {
    if (!open) return;
    // Focus moves into the overlay and comes back to whatever opened it, and
    // Tab cycles through the overlay's own three buttons instead of walking the
    // page hidden behind it.
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      else if (e.key === "ArrowRight") move(1);
      else if (e.key === "ArrowLeft") move(-1);
      else if (e.key === "Tab") {
        const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>("button");
        if (!buttons?.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus?.({ preventScroll: true });
    };
  }, [open, move]);

  const swipe = {
    onTouchStart: (e: React.TouchEvent) => {
      touchX.current = e.touches[0].clientX;
    },
    onTouchEnd: (e: React.TouchEvent) => {
      if (touchX.current === null) return;
      const dx = e.changedTouches[0].clientX - touchX.current;
      touchX.current = null;
      if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
    },
  };

  const current = certificates[at];

  return (
    <div className="max-w-[360px]">
      <div
        className="relative aspect-square overflow-hidden rounded-2xl border border-brand-olive/15 bg-white/70 shadow-[0_14px_34px_-18px_rgba(60,52,40,0.45)]"
        role="group"
        aria-roledescription="carousel"
        aria-label="Soulena's certificates"
        {...swipe}
      >
        {certificates.map((c, i) => (
          <button
            key={c.src}
            type="button"
            onClick={() => setOpen(true)}
            tabIndex={i === at ? 0 : -1}
            aria-hidden={i !== at}
            aria-label={`View ${c.title} full size`}
            className={`absolute inset-0 cursor-zoom-in p-4 transition-opacity duration-500 ${
              i === at ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <span className="relative block h-full w-full">
              <Image src={c.src} alt={i === at ? c.alt : ""} fill sizes="330px" className="object-contain" />
            </span>
          </button>
        ))}
      </div>

      <p className="mt-3 min-h-[2.75rem] text-[14px] italic leading-snug text-brand-charcoal/75" aria-live="polite">
        {current.title}
      </p>

      <div className="mt-2 flex items-center gap-4">
        <StepButton label="Previous certificate" onClick={() => move(-1)} direction="left" />
        <div className="flex items-center gap-2">
          {certificates.map((c, i) => (
            <button
              key={c.src}
              type="button"
              onClick={() => setAt(i)}
              aria-label={`Show ${c.title}`}
              aria-current={i === at}
              className={`h-1.5 rounded-full transition-all ${
                i === at ? "w-6 bg-brand-olive" : "w-1.5 bg-brand-olive/35 hover:bg-brand-olive/60"
              }`}
            />
          ))}
        </div>
        <StepButton label="Next certificate" onClick={() => move(1)} direction="right" />
      </div>

      {open && (
        // The three buttons carry z-10: the image box is positioned too and
        // comes later, so without it the box painted over the close and
        // previous buttons and swallowed their taps on a phone.
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-10"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          {...swipe}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 rounded-full bg-black/40 p-1.5 text-white/80 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              move(-1);
            }}
            aria-label="Previous certificate"
            className="absolute left-2 z-10 rounded-full bg-black/40 p-1 text-white/80 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white/70 sm:left-6"
          >
            <svg className="h-9 w-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="relative h-full w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image src={current.src} alt={current.alt} fill sizes="90vw" className="object-contain" />
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              move(1);
            }}
            aria-label="Next certificate"
            className="absolute right-2 z-10 rounded-full bg-black/40 p-1 text-white/80 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white/70 sm:right-6"
          >
            <svg className="h-9 w-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

function StepButton({ label, onClick, direction }: { label: string; onClick: () => void; direction: "left" | "right" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-brand-olive/50 text-brand-olive transition-colors hover:bg-brand-olive hover:text-white"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6}>
        <path
          d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
