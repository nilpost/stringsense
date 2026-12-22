import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { rootMetadata, structuredData } from "@/lib/metadata";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = rootMetadata;

/**
 * Root document.
 *
 * `<html lang>` is the English default; each page wraps its content in an
 * element carrying its own `lang`, and the client updates the document element
 * after hydration.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <script
          type="application/ld+json"
          // Escaping `<` prevents the JSON from closing the script element.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
