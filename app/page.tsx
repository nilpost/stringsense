import { StringSense } from "@/components/string-sense";

/**
 * Root route.
 *
 * Renders in English for crawlers and first paint, then adopts a saved or
 * browser-preferred language after hydration. The indexable, canonical pages
 * are `/en`, `/es` and `/ja`.
 */
export default function HomePage() {
  return <StringSense initialLocale="en" detectLocale />;
}
