/**
 * Locale registry.
 *
 * Every locale has its own crawlable URL (`/en`, `/es`, `/ja`) so search
 * engines can index each language separately, and the copy for all three is
 * bundled with the app — there is no runtime translation service.
 */

import type { Copy } from "./copy";
import { en } from "./en";
import { es } from "./es";
import { ja } from "./ja";

export type { Copy, FaqEntry } from "./copy";

/** Supported locales, in the order shown in the language picker. */
export const LOCALES = ["en", "es", "ja"] as const;

export type Locale = (typeof LOCALES)[number];

/** Locale served at `/` and used when nothing better can be determined. */
export const DEFAULT_LOCALE: Locale = "en";

/** BCP 47 tags used for Open Graph `locale` and `hreflang` style metadata. */
export const LOCALE_TAGS: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  ja: "ja_JP",
};

const COPY: Record<Locale, Copy> = { en, es, ja };

export function isLocale(value: unknown): value is Locale {
  return LOCALES.includes(value as Locale);
}

/** All user-facing strings for `locale`. */
export function getCopy(locale: Locale): Copy {
  return COPY[locale];
}

/**
 * Best-effort locale for a browser language tag such as `es-419` or `ja-JP`.
 * Returns `null` when the browser asks for a language StringSense has no copy
 * for, so the caller can keep the locale it already has.
 */
export function matchBrowserLocale(browserLanguage: string): Locale | null {
  const normalized = browserLanguage.toLowerCase();
  return LOCALES.find((locale) => normalized.startsWith(locale)) ?? null;
}
