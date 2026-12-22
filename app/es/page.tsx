import type { Metadata } from "next";
import { StringSense } from "@/components/string-sense";
import { localeMetadata } from "@/lib/metadata";

export const metadata: Metadata = localeMetadata("es");

/** Canonical Spanish page. */
export default function SpanishPage() {
  return <StringSense initialLocale="es" />;
}
