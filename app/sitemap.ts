import type { MetadataRoute } from "next";
import { LOCALES } from "@/i18n";
import { SITE_URL } from "@/lib/site";

/**
 * Date the localized pages last changed materially. Bump it only when the
 * content really changes — inflated `lastModified` values are ignored.
 */
const LAST_MODIFIED = "2026-08-13";

const languageAlternates = {
  ...Object.fromEntries(LOCALES.map((locale) => [locale, `${SITE_URL}/${locale}`])),
  "x-default": SITE_URL,
};

/** One entry per language, each listing all languages as alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: { languages: languageAlternates },
  }));
}
