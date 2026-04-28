// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import Header from "@/components/header";
import Footer from "@/components/footer";
import CookieConsent from "@/components/cookie-consent";
import { getCategories } from "@/lib/medusa";

/**
 * Fonts
 */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Helpers
 */
function getSiteUrl(): string {
  // IMPORTANT: don't ever fall back to localhost for SEO.
  // Configure NEXT_PUBLIC_BASE_URL in prod, but keep a safe default.
  return process.env.NEXT_PUBLIC_BASE_URL?.replace(/\/+$/, "") || "https://motoatv.bg";
}

const SITE_NAME = "MotoATV";
const SITE_URL = getSiteUrl();

// Put your static OG image in /public/og.jpg (1200x630 recommended)
const OG_IMAGE = "/og.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  // If you have an EN version, add it here. If not, keep only bg.
  alternates: {
    canonical: "/",
    languages: {
      bg: "/",
      // en: "/en",
    },
  },

  title: {
    default:
      "MotoATV - Качествено оборудване и сервиз за АТВ, триколки, електрически тротинетки и детски акумулаторни коли.",
    template: "%s | MotoATV",
  },

  description:
    "Вашата дестинация за АТВ, триколки, електрически тротинетки и детски акумулаторни коли. Предлагаме широка гама от резервни части, акумулатори, батерии, масла и гуми на супер цени.",

  // Keywords are low-impact nowadays, but harmless if curated (avoid huge lists).
  keywords: [
    "АТВ",
    "ATV",
    "резервни части",
    "масла",
    "тротинетки",
    "триколки",
    "гуми",
    "аксесоари",
    "Motul",
    "ARECA",
    "Mitas",
  ],

  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  // Favicons / PWA
  // Put these files under /public:
  // /favicon.ico, /icon-192.png, /icon-512.png, /apple-touch-icon.png, /site.webmanifest
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",

  // Good defaults; you can override per-route if needed.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  // Social previews
  openGraph: {
    type: "website",
    locale: "bg_BG",
    url: "/",
    siteName: SITE_NAME,
    title: "MotoATV - Качествено оборудване за АТВ, електрически тротинетки и акумулаторни коли",
    description:
      "Вашата дестинация за АТВ, триколки, електрически тротинетки и детски акумулаторни коли. Предлагаме широка гама от резервни части, акумулатори, батерии, масла и гуми на супер цени.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "MotoATV",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "MotoATV - Качествено оборудване за АТВ",
    description:
      "Вашата дестинация за качествено оборудване и части за АТВ, триколки, електрически тротинетки и детски акумулаторни коли.",
    images: [OG_IMAGE],
  },

  // Optional but nice: prevents auto-telephone/ address parsing issues on iOS
  // (can also be done via <meta name="format-detection" content="telephone=no" />)
  // other: {
  //   "format-detection": "telephone=no",
  // },

  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },

  // If you’re geo-focused, this can help some integrations (not a direct ranking factor)
  // category: "ecommerce",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  /**
   * Perf/crawl note:
   * - If getCategories() is slow and categories rarely change, consider caching/revalidate in your medusa fetch.
   * - Avoid making the whole app dynamic unintentionally.
   */
  const [categories, messages] = await Promise.all([getCategories(), getMessages()]);

  /**
   * JSON-LD: Organization/Store schema.
   * Use Store if you’re primarily retail; if you have a physical location, LocalBusiness also fits.
   * (Don’t put Product schema here — do it per product page.)
   */
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["Store", "LocalBusiness"],
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Качествено оборудване и сервиз за АТВ, триколки, електрически тротинетки и детски акумулаторни коли.",
    telephone: ["+359899500975", "+359888160284"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "с. Главиница, ул. Първа №100",
      addressLocality: "Пазарджик",
      postalCode: "4400",
      addressCountry: "BG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 42.1955,
      longitude: 24.3334,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "11:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "10:00",
        closes: "14:00",
      },
    ],

    // Recommended extras (fill if you have them):
    // logo: `${SITE_URL}/logo.png`,
    // image: [`${SITE_URL}${OG_IMAGE}`],
    // sameAs: [
    //   "https://www.facebook.com/yourpage",
    //   "https://www.instagram.com/yourpage",
    //   "https://www.youtube.com/@yourchannel",
    // ],
    // priceRange: "BGN",
  };

  return (
    <html lang="bg">
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* If you want to reduce iOS auto-linking */}
        {/* <meta name="format-detection" content="telephone=no" /> */}
      </head>

      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <CartProvider>
            <div className="flex flex-col min-h-screen">
              <Header categories={categories} />
              <main className="flex-grow">{children}</main>
              <Footer categories={categories} />
              <CookieConsent />
            </div>
          </CartProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
