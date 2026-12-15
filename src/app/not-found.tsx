import Link from "next/link";
import { FlowerIcon } from "@/components/icons/SocialIcons";
import { ROUTES } from "@/lib/constants";

// Shown for any address that doesn't exist. It used to be Next's stock
// "This page could not be found." line between her header and footer, with
// two <title> tags in the head; this keeps visitors on her site instead.
// No <title> of its own: a plain not-found can't export metadata in Next 16,
// and a hand-written <title> just lands beside the layout's after hydration.
// The page is served 404 + noindex, so the tab title is all it would change.
export default function NotFound() {
  return (
    <section className="bg-brand-cream px-4 py-24 md:py-32">
      <div className="mx-auto flex max-w-[560px] flex-col items-center text-center">
        <FlowerIcon className="mb-6 h-10 w-10 text-brand-olive" aria-hidden />
        <h1 className="font-serif text-3xl uppercase tracking-wide text-brand-charcoal md:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 text-brand-charcoal/75">
          This page has drifted off with the tide. Let&apos;s get you back to the
          mat.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href={ROUTES.home}
            className="rounded-full bg-brand-olive px-8 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-olive-dark"
          >
            Back to home
          </Link>
          <Link
            href={ROUTES.classes}
            className="rounded-full border-2 border-brand-olive px-8 py-3 text-xs font-bold uppercase tracking-wider text-brand-olive transition-colors hover:bg-brand-olive hover:text-white"
          >
            See classes
          </Link>
        </div>
      </div>
    </section>
  );
}
