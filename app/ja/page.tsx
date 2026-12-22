import type { Metadata } from "next";
import { StringSense } from "@/components/string-sense";
import { localeMetadata } from "@/lib/metadata";

export const metadata: Metadata = localeMetadata("ja");

/** Canonical Japanese page. */
export default function JapanesePage() {
  return <StringSense initialLocale="ja" />;
}
