import { LOCALES, type Copy, type Locale } from "@/i18n";
import type { ThemePreference } from "@/lib/preferences";

const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  es: "ES",
  ja: "日本語",
};

type Props = {
  copy: Copy;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  theme: ThemePreference;
  onThemeChange: (theme: ThemePreference) => void;
  tipsOpen: boolean;
  onToggleTips: () => void;
};

/** Brand, language and appearance pickers, and the quick-tips toggle. */
export function SiteHeader({
  copy,
  locale,
  onLocaleChange,
  theme,
  onThemeChange,
  tipsOpen,
  onToggleTips,
}: Props) {
  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label={copy.home}>
        <span className="brand-mark" aria-hidden="true">
          S
        </span>
        <span>StringSense</span>
      </a>

      <div className="header-actions">
        <div className="preferences">
          <label>
            <span>{copy.language}</span>
            <select
              aria-label={copy.language}
              value={locale}
              onChange={(event) => onLocaleChange(event.target.value as Locale)}
            >
              {LOCALES.map((value) => (
                <option key={value} value={value}>
                  {LOCALE_LABELS[value]}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>{copy.appearance}</span>
            <select
              aria-label={copy.appearance}
              value={theme}
              onChange={(event) =>
                onThemeChange(event.target.value as ThemePreference)
              }
            >
              <option value="system">{copy.system}</option>
              <option value="light">{copy.light}</option>
              <option value="dark">{copy.dark}</option>
            </select>
          </label>
        </div>

        <button
          className="how-link"
          type="button"
          onClick={() =>
            document.getElementById("guide")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          {copy.how}
        </button>

        <button
          className="menu-button"
          type="button"
          aria-label={tipsOpen ? copy.closeTips : copy.openTips}
          aria-expanded={tipsOpen}
          // Only reference the panel while it exists; a dangling aria-controls
          // points assistive technology at a missing element.
          aria-controls={tipsOpen ? "quick-tips" : undefined}
          onClick={onToggleTips}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
