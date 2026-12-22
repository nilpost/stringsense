import { LOCALES, type Copy } from "@/i18n";

const LOCALE_LABELS = { en: "EN", es: "ES", ja: "日本語" } as const;

type Props = {
  copy: Copy;
};

/**
 * Footer with crawlable links to every language. These plain `<a>` links are
 * what let crawlers discover the localized pages without running JavaScript.
 */
export function SiteFooter({ copy }: Props) {
  return (
    <footer>
      <span>StringSense</span>
      <p>{copy.footer}</p>
      <nav className="locale-links" aria-label={copy.language}>
        {LOCALES.map((locale) => (
          <a key={locale} href={`/${locale}`} hrefLang={locale}>
            {LOCALE_LABELS[locale]}
          </a>
        ))}
      </nav>
      <a href="#top">{copy.back}</a>
    </footer>
  );
}
