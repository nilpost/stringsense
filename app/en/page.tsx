import type { Metadata } from "next";
import { StringSense } from "@/components/string-sense";
import { localeMetadata } from "@/lib/metadata";

export const metadata: Metadata = localeMetadata("en");

/** Canonical English page. */
export default function EnglishPage() {
  return <StringSense initialLocale="en" />;
}
