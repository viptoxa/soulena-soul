import type { Metadata } from "next";
import { Playfair_Display, Inter, Dancing_Script } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/constants";
import { PRICING } from "@/lib/pricing";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Handwritten script for Soulena's name accents (matches the Canva)
const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

// The live domain. Every relative URL in metadata (canonical links, the share
// image) resolves against it; without it they come out relative or missing.
const SITE_URL = SITE.url;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Soulena Soul — Yoga & Movement Teacher | Phuket, Thailand",
  description:
    "Beach yoga classes, private sessions, sound healing, and mindful movement in Phuket, Thailand. Book your class with Soulena Soul.",
  keywords: [
    "yoga Phuket",
    "beach yoga Thailand",
    "private yoga class Phuket",
    "sound healing Phuket",
    "movement teacher Thailand",
    "Soulena Soul",
  ],
  openGraph: {
    title: "Soulena Soul — Yoga & Movement Teacher",
    description:
      "Beach yoga classes, private sessions, and sound healing in Phuket, Thailand.",
    locale: "en_US",
    type: "website",
    siteName: "Soulena Soul",
  },
  twitter: {
    card: "summary_large_image",
    title: "Soulena Soul — Yoga & Movement Teacher | Phuket",
    description:
      "Beach yoga, private sessions, and sound healing in Phuket, Thailand.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Read off the live price list so the search listing can't drift from it
// again: it said 400-7500 THB long after the duo 10-pack went to 17,000.
const allPrices = PRICING.flatMap((family) => family.tiers.map((tier) => tier.priceTHB));
const PRICE_RANGE = `${Math.min(...allPrices)}-${Math.max(...allPrices)} THB`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Soulena Soul — Yoga & Movement",
  description:
    "Beach yoga classes, private sessions, sound healing, and mindful movement in Phuket, Thailand.",
  email: "soulena.soul@gmail.com",
  telephone: "+66850350848",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Phuket",
    addressCountry: "TH",
  },
  areaServed: {
    "@type": "Place",
    name: "Phuket, Thailand",
  },
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image.jpg`,
  sameAs: [SITE.instagram, SITE.threads],
  priceRange: PRICE_RANGE,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${dancing.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
