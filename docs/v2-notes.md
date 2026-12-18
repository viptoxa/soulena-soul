# Soulena v2 — build notes

Source of truth for v2 = Soulena's Canva walkthrough video (`content v2/…​.MOV`, gitignored)
+ her pricing screenshots. `content v2/` and `public/photos/` hold raw assets (gitignored);
only optimized images in `public/images/` are shipped.

## ⚠️ Which Canva file is live
**Current: `DAHUiNdgrB4`** — "Soulena's Website Draft – 7/09", the copy Anton took into
his own account on 2026-09-07 (share link https://canva.link/h3jx2w37t232hoi). Two older
designs share the title "Soulena's Website Draft": `DAHO4qLkq9E` (what v2 was built from)
and `DAHJujTryBo` (the 2026-08-19 Package redesign). Both are **stale**. Always run
`search-designs` sorted by `modified_descending`, or `resolve-shortlink` on whatever link
she sends, rather than trusting an id written down here.

## Structure decision (UPDATED after full Canva access via Canva MCP)
The full Canva (11 pages, design id DAHO4qLkq9E) revealed a genuine **multi-page** site —
so the site is now multi-page, matching her design. Nav: Home / About / Classes / Booking / Contact.
Routes: `/` `/about` `/classes` `/booking` `/pricing` `/payment` `/contact` `/sanctuary` `/sanctuary/inquiry`.
Sanctuary is the dark/luxury exception. We keep OUR interactive Leaflet map (client prefers it).
Backup of the pre-rebuild layout: git tag `checkpoint-2026-07-09` + branch `backup/pre-multipage-rebuild`.

## Mobile
First full responsive pass done 2026-08-18 — verified clean at 320 / 375 / 390px on all
nine routes. See [[feedback_mobile_verification]] in memory: the pane's screenshot tool
returns stale frames after a JS scroll, so audit with a hidden iframe + DOM measurement.

## Section build status — ALL PAGES BUILT ✅
- [x] Home — Hero (3 slides, 4.5s) → MOVE → Join My Classes (cards→pages) → MEET YOUR INSTRUCTOR → A Glimpse Into My Working Space → footer.
- [x] Footer — "Let's Practice Together" hands-with-flowers + rotating "NEW STUDENT 10%" badge.
- [x] /about — MORE ABOUT ME (quotes, pharmacist, Teaching Exp, Certifications, Other Locations) + gallery + "Gentle Words" testimonials.
- [x] /classes — Class Pricing note + Weekend Beach + Private Session (ClassDetailBlock) + Group Hotel & Wellness + Sanctuary teaser + map.
- [x] /pricing — 4 families (`src/lib/pricing.ts`) + policies. **Rebuilt 2026-08-19** on her
      redesigned Canva page 8: cream paper, botanical branches, gold lotus, outlined cards
      with family icon badges. Feature bullets became a single validity line; families gained
      a blurb + icon; online tiers renamed Class -> Session. Assets `pkg-lotus.png`
      and `pkg-leaf-{a,b,c}.png` were keyed out of the Canva export. **Approved
      2026-08-20**, with badges alternating green `#807b5d` / gold `#d69e30` per
      family and her laptop drawing in the Single Session card.
      **Sharpness fix 2026-08-20** — she said the laptop drawing looked blurry.
      Canva now refuses PNG/JPG exports of this design at any width ("Not allowed
      to access design"), but **PDF export still works**, and a Canva PDF embeds
      each placed image as its own object. So `pdfimages -all -png` on a page-8
      PDF gives her drawing at its own resolution with a real alpha smask — no
      keying, no page-render upscale. That is now `pkg-online-laptop.png`
      (183x120 of true detail, padded on the left to 227x120 so the *laptop*
      sits at the canvas centre, then a premultiplied 2x LANCZOS upscale to
      454x240 — the PDF stores black under transparent pixels, so a straight
      RGBA resize fringes the strokes). The retired `pkg-online-illustration.png`
      also carried a stray full-width rule across its bottom two rows, keyed in
      from the card divider. The CSS lost its `translate-x-[9.5%]` (a fractional
      composited offset that resampled the image) and is now `w-[39%]
      max-w-[130px]`, reproducing the 27.29% of card width she drew. Verified:
      laptop-to-card-centre delta <= 0.004px at 375/768/1024/1280/1440, and the
      file now downscales (0.45-0.57x at DPR 2) instead of upscaling.
- [x] /booking — Cal.com availability (BookingSection) + inquiry form (BookingInquiry→WhatsApp) + policies.
- [x] /payment — Card (Stripe, per-package links) / Bank transfer / Thai QR (click-reveal + WhatsApp slip) / Cash.
- [x] /contact — Contact (WhatsApp/email/Instagram) + interactive map.
- [x] /sanctuary — dark luxury: hero + Mind–Body Connection + Creating Space (Curated Yoga/Sound Bath + 2h experience).
- [x] /sanctuary/inquiry — dark inquiry form (InquiryForm).

## Her detail pass — 2026-09-07 ("My little details to disturbing your peaceful night")
An 8-page annotated PDF plus a redesigned Classes page in `DAHUiNdgrB4`. All of it is
implemented except the hero photo, which needs a file only she has:

- **Header** — the four icons were two sizes (w-4 / w-5); all are w-5 now. WhatsApp and
  Mail moved to the right-hand cluster so the top-left corner is free for the logo she is
  drawing; that corner is an empty spacer until it arrives.
- **Nav** — reordered to Home / About / Classes / Packages / Booking / Sanctuary /
  Contact, and **Packages** added: `/pricing` had been live for weeks with no nav entry.
- **Home** — "Join My Classes" is 31px on a phone (the other section headings are still
  27px; she only asked about this one). "Simply move with Soulena Soul" is sans italic.
- **Footer** — "Explore . Follow Along" italic. The discount badge is re-cut to her
  reference: two widely spaced ring repeats instead of three cramped ones, a bigger NEW
  STUDENT* / 10%, and the asterisk note lifted out of the ring. The word gaps are
  non-breaking spaces — SVG collapses ordinary whitespace and the two words ran together.
- **/about** — "Soulena Soul" now overlaps "MORE ABOUT ME", tilted 2.5° and at 80%
  opacity. The rotated span is `inline-block` on purpose: rotating the full-width block
  pivots an 1100px box and throws the line right off. The photo grid became a stepped
  collage in the style of the Sanctuary one (`AboutGallery`), which is what she asked for;
  photos are dealt round-robin into three frames so any number of them works.
- **/classes — rebuilt** on her new page 5: centred title with a gold rule, a two-line
  tagline, three chips, and outlined cards with sand icon discs (`ClassIcons`). Weekend
  Beach keeps one photo and three stacked cards; Private Session has two photos and pairs
  the areas and price cards. That pair stacks again between lg and xl, where each card
  narrows to ~185px and every price line broke in two.
- **Payment popup** — the price buttons no longer jump straight to Stripe. `PayButton`
  opens a dialog offering card, PromptPay QR, bank transfer and cash, which is what she
  asked for; it is used on both /classes and /pricing, and `src/lib/payment.ts` is now the
  single source for the bank details /payment also renders. **Do not drive that dialog
  from the element's own `close` event** — it does not fire on `close()` in every engine,
  which left `document.body` locked at `overflow:hidden` and froze the page behind it.
  React state drives it, and Escape is handled by hand.
- **Buttons** — the filled button now carries a transparent 2px border so it is exactly
  the height of the outlined one; the outline had been adding 4px.
- **/booking** — "Booking the Class" matches "Class Pricing" (32px / 6xl), and both
  signatures use the sans italic she prefers.
- **/sanctuary** — the teaser rule lost its six chevrons ("this looks like a fishbone")
  and is the clean rule from the inquiry page. The orb bullets were measured 4.7px outside
  the disc at phone width; phone padding, portrait size and type are a step down, and
  every orb now clears the rim by at least 10px at 320–1280.
- **/contact** — the channel list moved from inside the map block to directly under the
  heading.
- **Sanctuary inquiry** — participants is digits-only (stripped on input, since
  `type="number"` still lets "e" and "+" through), and interests / preferred location are
  free-text fields with the old options offered underneath as suggestions.

### ⏳ Still needs something from her
- **Hero slide 1** — she wants the rocks-by-the-sea photo from page 3 of her Canva ("one
  of my favorite photos"). The copy embedded in the PDF is 648×800, nowhere near enough
  for a full-bleed hero, so this waits for the original off her Drive.
- **Class photos** are placeholders pulled from the Canva PDF (`class-beach-sunset.jpg`
  640×427, `class-private-1/2.jpg` 320×400). Swap them for the originals — nothing else needs touching:
  `PHOTO_SIZES` in `ClassDetailBlock.tsx` declares the widths the photos really
  occupy (a flat 460px single / 224px paired from 1212px up), checked against the
  rendered boxes at 375/768/1024/1280/1600, so Next uses the extra resolution the
  moment it exists. Drop the files into `public/images/` under the same names and
  redeploy. She confirmed on 2026-09-08 that she is uploading them.
- **"Movement-inspired sessions blending yoga, mobility & flow"** — the live Canva drops
  "mindful", her screenshots still have it. Following the Canva; worth confirming.
- **Nai Harn +200 THB travel fee** — her redesigned areas box drops it. Kept as a footnote
  on that card rather than silently losing a charge.

## Her "Final.Final.Maybe Final" pass — 2026-09-09
Eleven annotated pages plus a Drive folder of originals (three hero frames at
4269x2400, the Classes hero, both class blocks, twenty About photos, her logo
and flower in SVG, a palm drawing). Everything in it is live except two items
that are hers to answer, below.

- **Warm white.** "The white text throughout the website isn't pure white."
  `--color-white: #f9f8f0` is redefined in `@theme`, so every `text-white`,
  `bg-white`, `border-white` and their opacity variants follow — one line
  instead of touching eighteen files. The value is the fill from her own mark.
- **Logo** in the top-left: `brand-mark.png` (her SVG keyed off its white
  plate) plus a set wordmark, all caps with a larger leading S per word. It
  drops out between md and lg, where seven nav items leave no room.
- **Flower** re-cut. Her SVG is a 29KB traced outline of a regular rosette, so
  `FlowerIcon` draws it: the petal's cubic control points are a least-squares
  fit to her measured half-width profile (widest 0.249R at 0.79R, rms 0.007R).
  It turns slowly above the hero, as she asked.
- **Booking is the calendar only** and the nav label reads Availability; the
  route stays `/booking` so shared links live. Pricing + Policies is on
  Packages alone now. Classes lost its pay pills for the same reason.
- **Packages**: "Private Session" (no "Pack"), a Single Private Session card
  quoting 1,400 | 2,200 | 3,000 with one Stripe link per group size behind the
  popup, "Select" on every button, her palm on the drop-in card, and subtitles
  that honour newlines so they break where she marked them.
- Also: About's carousel (twenty photos, three non-overlapping columns, only
  the neighbouring frames mounted), the Glimpse circles on one level under
  "YOGA . NATURE . PEOPLE . PRESENCE" between hairlines, centred footer nav
  with "|", the badge ring with dots, inline-SVG arrows, contact in four boxes,
  the inquiry list in her order, Sanctuary's tracked-out white lines, rounded
  collage corners with a lean on transition, and a 420ms blurred mobile menu.

### ⏳ Waiting on her
- **Testimonials.** She asked for the names unblurred and sent the originals,
  but they carry full surnames (Paul's and Jana's), an e-mail handle
  (Elisa's) and Jana's face — and Paul & Sarah's consent was explicitly
  "so long as no personal information is visible". Not done. The offer on the
  table: re-cut from her high-res files so they are crisp, first names open,
  surname/e-mail/avatar still covered.
- **"Mistrully"** for the About script line — a Canva font, needs the file and
  a licence to serve it.

## Turbopack root — read this before debugging a dev-server 404
`next dev` began answering **404 on every route, "/" included**, while
`next build` stayed green. Turbopack picks the project root by looking for a
lockfile and there is a stray `/Users/anton/package-lock.json` from 2023 above
this directory; when it chooses that one, nothing under `src/app` resolves.
`turbopack.root` is pinned in `next.config.ts`. Do not remove it.

## Pushing: force HTTP/1.1 when the commit carries images
A push with ~8MB of new photos fails as "the remote end hung up unexpectedly"
and then lies with "Everything up-to-date" — check `git ls-remote` rather than
believing it. This works:
`git -c http.postBuffer=524288000 -c http.version=HTTP/1.1 push origin main`

## Remaining polish (nice-to-have)
- Hero 3 nav dots already present; confirm slide transition feel.
- "A Glimpse" gallery — approximate her curved-text circular collage more closely (currently staggered circles).
- Map: hover a beach name → highlight its pin (her dev note).
- Sanctuary: her dev-note immersive auto-gallery for the middle section.
- Orphaned: old ContactSection.tsx no longer routed (safe to delete later).

## Client sign-off (2026-08-13)
Soulena reviewed the whole live site and approved it. She tested both forms herself
(booking + Sanctuary inquiry) and confirmed the WhatsApp hand-off carries every field.

- **Testimonials — permission GRANTED, redaction stays.** Soulena collected the
  students' consent (2026-08-18). Paul & Sarah granted it **conditionally**: "so long
  as no personal information is visible", so their surname must remain hidden. Jana
  gave unconditional consent; Elisa/Felix and Tina's replies were never shown to us.
  `/about` therefore keeps `about-testi-{1,2,3}-r.jpg`, where surnames, the
  Elisa's sender handle and Jana's profile photo are burned out of the JPEG
  pixels (a CSS mask would have left the original fetchable at its own URL) and the
  originals are deleted from `public/`. Only first names are published, which is what
  Paul's condition requires. To restore a specific one anyway:
  `git show 30501f3^:public/images/about-testi-1.jpg` and drop the `-r` suffix in
  `TestimonialsSection.tsx`.
- **Prices are final** and now show **THB only** — she asked to drop the USD
  approximations, so `priceUSD` is gone from `PricingTier`. Stripe converts to the
  visitor's own currency at checkout anyway.
- **Stripe — ALL LINKS LIVE (2026-08-18).** Ten packages carry `stripeUrl` in
  `src/lib/pricing.ts`; the four single-session prices quoted only on /classes
  (beach drop-in + private for 1/2/3 people) use `PAY_LINKS` in
  `src/app/classes/page.tsx`. Every link was opened and checked — product name and
  THB amount match the tier it is attached to in all twelve cases. If she adds a new
  package, add the tier plus its `stripeUrl` and the button appears automatically.
- **Bank details are live on `/payment`**: KBANK 043-186-9241, Miss Jitpisut
  Ponsumritchok; PromptPay 085-035-0848.
- **Cal.com**: she is checking her availability and deleting the default 15/30-min
  event types herself.

## Pricing (confirmed final 2026-08-13 — THB only)
Beach: Drop-in 400฿ · 3× 1,100฿ · 5× 1,800฿
Private: 5× 5,500฿ · 10× 10,000฿
Duo: 5× 9,000฿ · 10× 17,000฿
Online 1:1: Single 1,200฿ · 5× 5,200฿ · 10× 9,500฿

## Image asset map (public/images/, curated by workflow wf_04701cd5)
hero-1/2/3, about-main, instructor-a/b, card-beach(Photo_014), card-private, card-event,
card-sanctuary, gallery-1..6, testimonial-1..4, sanctuary-hero, sanctuary-1..4, sea-pearl.png,
footer-hands.jpg, contact-bg.jpg, booking-bg.jpg.

## STILL OPEN
1. Avatar — she has no front-facing headshot yet and will shoot one.
2. Sanctuary photos are daytime only; she is happy for us to colour-grade them to
   match the dark page.
3. Notion self-editing for prices + a short walkthrough for her (prices are locked now).
4. Cal.com — confirm she finished tidying her availability and event types.
5. (optional) One more true sunset/beach landscape for the 3rd hero slide.

## 2026-09-11 pass — "only these 3 little pages" (shipped 2026-09-12)

Closed by her in the same message, so they need no further work: the four hero buttons
stay as built, the testimonials **stay blurred** ("we can just keep their names blurred
like that, it's totally fine"), and the fonts are fine — **Mistrully is no longer wanted**.

| Her note | What shipped |
|---|---|
| First hero image → the photo of her doing yoga | `hero-v3-3.jpg` moved to the front of `HERO_IMAGES`; the other two keep their order. It was already in the repo, nothing to download. |
| Meet Your Instructor | Back to `instructor-v2.jpg`. "The original photo" means the yoga pose — her reason ("since I'm doing a yoga pose it connects with 'Simply move with Soulena Soul'") only fits that one, and the three options she lists are all about adding a small circular face photo, which only makes sense when the face is not the subject. She declined the inset. Bonus: it is a native 4:5, so `aspect-[4/5]` stops cropping her. |
| "Make these icons rotate continuously" | The rotation moved **into `FlowerIcon`** (`.flower-turn` in `globals.css`, 30s, stops under `prefers-reduced-motion`) instead of onto each call site, so all twenty flowers turn and none can be missed. The hero's old `[animation:spin_30s…]` was removed so it does not fight the class. |
| "Make all the text on these buttons Bold" | `font-bold` on all 15 pill buttons. Arrows are SVG strokes and are untouched — "the arrow size is okay now no need to be Bold". Verified by grepping every built page for a `rounded-full … uppercase` class without `font-bold`: zero. |
| Class Pricing photo in her colour tone | `classes-hero-v4.jpg`, from her `CLASSES.PNG` Canva export. Her grade flattens the frame hard (channel spread 77 → 39) and drops the blue. The section's `#123044/45` scrim is unchanged, and under it the copy went from 3.5:1 to **4.4:1** against the brightest tenth of its backdrop. |

**`sizes` had to change with it.** The new file is 16:9 where the old was 3:4, so on a phone
the box is far taller than the picture and `object-cover` scales it to roughly three times
the viewport width. `100vw` would have fetched a third of the pixels it renders at. It is now
`(min-width: 1024px) 100vw, (min-width: 640px) 150vw, 320vw`. Same trap as the class photos
on 2026-09-09 — whenever an image's aspect ratio changes, re-derive `sizes`.

### Bug found while checking, now fixed
**The pay popup was opening in the top-left corner of the window.** A modal `<dialog>` is
centred by the UA sheet's own `margin: auto` against `inset: 0`, and Tailwind v4 preflight
sets `margin: 0` on `*`, which silently removed it (`getComputedStyle(dialog).margin` →
`"0px"`). Fixed with `m-auto` on the dialog. This is almost certainly what Soulena meant on
2026-09-09 by "please center-align everything" — centring the copy fixed only half of it.

### Still open
The About carousel shows `about-gal-v3-03.jpg` twice. It is not a duplicate file: 20 photos
deal into three lanes as 7/7/6 and `steps = max(lane lengths)`, so the six-photo lane wraps
back to its first photo at step 6 — the same photo, same column, first and last dot. **One
more photo makes it 7/7/7 and the repeat disappears**, which is what she offered. It was not
in the Classes folder pulled on 2026-09-12; it would be in the **About** folder on her Drive.

### Her Drive is not browsable from here
The connector sees the shared folder `Soulena Website Photos`
(`1iDjzJtualHWg-nOCrfPnvNJ781cbsWu_`) but `parentId = '…'` returns nothing and none of her
files are indexed, so subfolders are invisible. Anton downloads the folder by hand — the
2026-09-09 drop is at `Soulena Website Photos – 9:09/`. Ask him rather than fighting it.

**Closed 2026-09-12.** Her `IMG_7278` shipped as `about-gal-v3-21.jpg`, appended (not in
filename order — it is the frame beside -01's IMG_7279, and first in the list the two
near-twins would have opened the carousel side by side). Lanes are 7/7/7, every step was
enumerated: no photo appears twice, none is skipped. **Keep `GALLERY_IMAGES` a multiple of
three.** Nothing from her feedback is outstanding.

## 2026-12-15 — QA pass (Soulena paused new requests; Anton asked for a sweep)

Checked on prod: 9 routes 200; tsc and eslint clean (5 deliberate `<img>` warnings in
PricingSection remain); all 13 Stripe links open live checkouts with the right product and
THB price; Cal.com embed (`soulena.soul`) loads; 375px and 768px show no horizontal overflow,
broken images or console errors on any page; home ships ~200 KB JS (br), 13 KB CSS, hero
17-29 KB AVIF on phones. PageSpeed API was out of anonymous quota, so no Lighthouse score.

| Fixed | Was |
|---|---|
| Header: inline nav from `lg`, burger below; phone number from `xl` | 768-1,023: CONTACT ran into the WhatsApp icon and Threads was cut by the screen edge. 1,024-1,072: the number wrapped to two lines and touched CONTACT |
| `src/app/opengraph-image.jpg` (+ `.alt.txt`), cropped from `hero-v3-3` | No `og:image` anywhere, so WhatsApp/Instagram/Facebook link previews had no picture |
| `metadataBase`, per-page `alternates.canonical` | No canonical URLs. Set per page, not in the layout: nested fields replace, so a layout canonical would have marked every page as `/` |
| Unique descriptions on about, classes, pricing, payment, contact, inquiry | Six pages reused the home description |
| `robots.ts`, `sitemap.ts` (from `ROUTES`) | Both 404 |
| `not-found.tsx` with our buttons | Next's stock one-liner |
| JSON-LD: `url`, `image`, `sameAs`, `priceRange` computed from `PRICING` | `priceRange` still said 400-7500 THB |
| Removed 43 unreferenced images, 5 create-next-app SVGs, dead `ContactSection.tsx`, unused imports | `public/images` 23 MB → 15 MB. `instructor-v3.jpg` and `classes-hero-v3.jpg` kept as the one-line reverts |

Not changed: heading levels skip (about 1→3, classes 2→4) — cosmetic for screen readers;
`/payment` is reachable only by direct link (nothing in the nav points to it) but still works.
A plain `not-found.tsx` can't export metadata in Next 16, so the 404 tab shows the site title.

## 2026-12-16 — map tiles (`74f1e72`)

CARTO's basemaps now need an API key: without one every tile is an "API KEY REQUIRED"
watermark (checked by curl with and without a Referer), so the Phuket map on /classes and
/contact showed an empty grid. Switched `PhuketMap` to OpenStreetMap's own tiles (no key; the
attribution their usage policy asks for), muted by `.soulena-tiles` in `globals.css`. Labels
are in Thai, as OSM draws local names. To get CARTO's English light map back: a free key
(no account, commercial use free up to 1M requests a month) from carto.com/basemaps/apikey,
then add it to the tile URL. Verified on prod: tiles load at the island view and after a
click flies to zoom 13.

## 2026-12-17: her "minor adjustments" PDF (8 pages, 15 items) and Drive folder

Source: `Soulena Web 17-12-2026.PDF` plus her Drive folder (13 files: portrait, handwriting,
coconut tree drawing, 6 India photos, 3 certificates). Checked on a production build at 1440
and 390 (pay dialog also at 375 and 320).

| Her ask | Done |
|---|---|
| Hero: move the flower icon 1 step down | `HeroSlider` avatar `mb-6`, icon `mb-3` |
| Footer: "*For Weekend Beach Classes only" 1 step down | `Footer` note `mt-1 md:-mt-1` |
| Home: thinner frame on "Read more about Soulena" | `border` (1px) instead of `border-2`. Her request overrides our outlined-button style here |
| Classes: buttons of different heights | "Get in Touch" and "Enter the Sanctuary" get a transparent `border-2`: all six are 44px |
| Classes: Sanctuary teaser icon same as the intro one | `h-8 w-8` like `ClassPricingIntro` |
| Pay dialog: "PAY" title on one line on a phone; blue frame on the X | one line, sized to the dialog width (see the review pass below); focus goes to the dialog body (`tabIndex=-1`), the X keeps a ring only for keyboard users |
| Drop-in palm a little bigger | `pkg-palm.png` is now her own coconut tree drawing, tightly cropped (the old file had empty padding), `maxWidthPx` 92 |
| Sanctuary circle: "make it align" | Each line's letter-spacing set so SOUL &, SOUND, SANCTUARY and the longer small lines all measure the same (381px at 1440, 158.7px at 390); small lines 25% larger. Phone sizes are now exactly desktop x 78/52.2 |
| Glimpse: PC like the mobile version | Curved SVG title dropped; the mobile h2 + tagline on desktop too, circles kept |
| Inversion flower a bit bigger | `w-9 h-9` |
| Sanctuary pearls: small pearl solid, in front | `sss-pearls.png` rebuilt: the big pearl's share taken out of the overlap, small pearl set to 100% |
| Font colours: Gentle Words "the same color as MORE ABOUT ME"; Contact and Based in Phuket "not really the same color"; page 4 "black-black, black-brown or black-blue" | `--color-brand-charcoal` #2d2a26 → slate #3f4c54 (one token, easy to revert); the `SLATE` constants #3a4e5d → #3f4c54; package card titles #171512 → slate. Kept on purpose: Canva accents olive #635f46 (package family headings), brown #78584d (class detail labels), sage #8d8f82 (group heading), plum #7d2b52 (policies) |
| About: new certifications text + certificate photos, "slide able" | List updated (Anuttara sub-line); new `CertificateSlider` (fade, arrows, dots, swipe, tap for fullscreen, Esc/arrow keys). Certificates show her full legal name, which she sent herself |
| Contact: her sentence, portrait (PC + mobile), handwriting (PC only) | `ContactMapSection` header rebuilt; `contact-portrait.jpg`, `contact-handwriting.png` (ink cut out of her photo) |
| Classes: "Join My Classes" → playful, all caps | "Join Me on the Mat" |
| About gallery: 6 more photos | `about-gal-v3-22..27` (India course), 27 photos = 9 sets |

Review pass before pushing (one code critic, one critic against her PDF), and what came of it:
- Certificate lightbox: the image box painted over the close and previous buttons (no z-index),
  so on a phone neither could be tapped. Fixed with `z-10`. Focus now moves to Close, Tab cycles
  inside, focus returns to the card on close, and the caption is `aria-live`.
- Pay dialog: the one-line title had shrunk below the card headings (17px against 18px). The
  dialog is now 94vw with 16px side padding, the title is `min(22px, (94vw-32px)/18)` (18.6px at
  390, one line from 320 to 414), and the card headings are 16px on a phone. The close button's
  keyboard ring is now full opacity.
- "Join Me on the Mat" is `min(31px, 8vw)` with `text-balance`, so "MAT" no longer wraps alone
  at 360px.
- Palm drawing: 80 to 92px (92x83, about the laptop drawing's area). Certificate 1's caption now
  uses her list wording.
- Removed the testimonial surnames and the sender handle from this file. They were committed in
  `1e1ba7f`/`ed668cf` and are still in the public history.
- Not changed: on a phone the footer nav leaves a "|" at the end of its first row. This dates from
  2026-09. A CSS-only fix fails on centred rows: at 320/360 it put a bar in front of HOME. A proper fix
  needs a small script on every page.

Case page for Craftive: her reply ("checking the overall again... will send the detail back")
is not yet an explicit OK, so the case stays `draft: true`.

## 2026-12-18: footer nav "|" fixed, Craftive case live

- Footer nav (`FooterNav.tsx`, client): every bar is drawn in the gap to the left of its item, absolutely
  positioned, so it takes no layout space. A small script (`ResizeObserver` on the nav and the items) hides
  the bar of any item that starts a wrapped line. Hiding a bar changes no width, so the wrap it was
  measured on stays the same. Measured against the live site before the change: the stray bar showed at
  every width up to 768 (end of a row), and it pushed the rows 8px off centre. After: no stray bar from
  320 to 1440, rows centred, the same wrap (3/2/2 at 320-360, 4/3 at 375-414, 6/1 at 768, one row from
  1024), the gap 29px / 37px as before (28.7 / 37.3), the bar within 0.5px of the text's middle. Before and
  after picture: `docs/previews/footer-nav-before-after.png` (local, git-excluded).
- Craftive case page published on her OK of 2026-12-18: https://craftive.dev/work/soulena-soul
  (Craftive repo `3c37bb0`).
