/**
 * Search metadata and structured data.
 *
 * Every locale gets a canonical URL and a full set of `hreflang` alternates so
 * Google and answer-engine crawlers can index each language separately. See
 * `docs/seo-strategy.md` for the reasoning behind these choices.
 */

import type { Metadata } from "next";
import { LOCALE_TAGS, type Locale } from "@/i18n";
import { SITE_NAME, SITE_URL } from "./site";

type LocaleSeo = {
  title: string;
  description: string;
};

const SEO: Record<Locale, LocaleSeo> = {
  en: {
    title: "Free Online Guitar Tuner for Any Guitar | StringSense",
    description:
      "Tune acoustic, electric, and classical guitar through your computer or iPhone microphone. Free visual tuner with Standard, Drop D, and half-step-down tuning.",
  },
  es: {
    title: "Afinador de guitarra online gratis | StringSense",
    description:
      "Afina una guitarra acústica, eléctrica o clásica con el micrófono del ordenador o iPhone. Afinador visual gratis con afinación estándar, Drop D y medio tono abajo.",
  },
  ja: {
    title: "無料オンラインギターチューナー | StringSense",
    description:
      "パソコンやiPhoneのマイクで使える無料のビジュアルギターチューナー。スタンダード、ドロップD、半音下げに対応。",
  },
};

/** Language alternates shared by every page, including the `x-default` root. */
const LANGUAGE_ALTERNATES = {
  en: "/en",
  es: "/es",
  ja: "/ja",
  "x-default": "/",
};

const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "StringSense visual guitar tuner",
};

/** Metadata for a localized page. */
export function localeMetadata(locale: Locale): Metadata {
  const { title, description } = SEO[locale];

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: LANGUAGE_ALTERNATES,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: `/${locale}`,
      locale: LOCALE_TAGS[locale],
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/** Site-wide defaults applied by the root layout. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SEO.en.title,
  description: SEO.en.description,
  applicationName: SITE_NAME,
  alternates: {
    canonical: "/en",
    languages: LANGUAGE_ALTERNATES,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Free Online Guitar Tuner | StringSense",
    description: "Tune every string with confidence using your device microphone.",
    url: "/en",
    locale: LOCALE_TAGS.en,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online Guitar Tuner | StringSense",
    description: "Tune every string with confidence using your device microphone.",
    images: [OG_IMAGE.url],
  },
};

/**
 * `WebSite` and `SoftwareApplication` JSON-LD.
 *
 * Only claims that are actually true are described here — no invented ratings
 * or reviews, which would be a structured-data policy violation.
 */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: ["en", "es", "ja"],
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#app`,
      name: SITE_NAME,
      url: SITE_URL,
      description:
        "A free browser-based visual guitar tuner for acoustic, electric, and classical guitars.",
      applicationCategory: "MusicApplication",
      applicationSubCategory: "Guitar tuner",
      operatingSystem: "Any device with a modern web browser and microphone",
      browserRequirements: "JavaScript and microphone permission required",
      inLanguage: ["en", "es", "ja"],
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "Real-time microphone pitch detection",
        "Standard, Drop D, and half-step-down tunings",
        "Acoustic, classical, and electric guitar guidance",
        "English, Spanish, and Japanese interface",
        "Audio processed locally in the browser",
      ],
    },
  ],
};
