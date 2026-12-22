"use client";

import { useCallback, useEffect, useState } from "react";
import { DEFAULT_LOCALE, getCopy, matchBrowserLocale, type Locale } from "@/i18n";
import { playReferenceTone } from "@/lib/audio";
import { DEFAULT_TUNING, type Instrument, type TuningName } from "@/lib/guitar";
import { preferences, type ThemePreference } from "@/lib/preferences";
import { usePitchDetector } from "@/lib/use-pitch-detector";
import { useTunerState } from "@/lib/use-tuner-state";
import { FeedbackDialog } from "./feedback/feedback-dialog";
import { FaqSection } from "./faq-section";
import { GuideSection } from "./guide-section";
import { QuickTips } from "./quick-tips";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { TunerPanel } from "./tuner/tuner-panel";

type Props = {
  /** Locale of the route being rendered; also the server-rendered language. */
  initialLocale?: Locale;
  /**
   * True on `/`, which has no language of its own and may therefore adopt a
   * saved or browser-preferred language after hydration.
   */
  detectLocale?: boolean;
};

/**
 * The StringSense application shell.
 *
 * Holds the preferences every section reads (language, theme, guitar, tuning)
 * and owns the microphone lifecycle. Presentation lives in the child
 * components; the tuning maths lives in `lib/`.
 */
export function StringSense({
  initialLocale = DEFAULT_LOCALE,
  detectLocale = false,
}: Props) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [theme, setTheme] = useState<ThemePreference>("system");
  const [instrument, setInstrument] = useState<Instrument>("classical");
  const [tuning, setTuning] = useState<TuningName>(DEFAULT_TUNING);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [tipsOpen, setTipsOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const copy = getCopy(locale);
  const microphone = usePitchDetector();
  const state = useTunerState({
    tuning,
    frequency: microphone.frequency,
    running: microphone.running,
    selectedIndex,
  });

  useStoredPreferences({ detectLocale, setLocale, setTheme, setInstrument, setTuning });
  useAppliedTheme(theme);
  useDocumentLanguage(locale);

  const changeLocale = (value: Locale) => {
    // Each language has its own indexable URL, so switching is a navigation.
    preferences.writeLocale(value);
    window.location.assign(`/${value}`);
  };

  const changeTheme = (value: ThemePreference) => {
    setTheme(value);
    preferences.writeTheme(value);
  };

  const changeInstrument = (value: Instrument) => {
    setInstrument(value);
    preferences.writeInstrument(value);
  };

  const changeTuning = (value: TuningName) => {
    setTuning(value);
    setSelectedIndex(null);
    preferences.writeTuning(value);
  };

  const closeFeedback = useCallback(() => setFeedbackOpen(false), []);

  const errorMessage = microphone.error
    ? microphone.error === "denied"
      ? copy.micDenied
      : copy.micFailed
    : "";

  return (
    <div lang={locale}>
      <SiteHeader
        copy={copy}
        locale={locale}
        onLocaleChange={changeLocale}
        theme={theme}
        onThemeChange={changeTheme}
        tipsOpen={tipsOpen}
        onToggleTips={() => setTipsOpen((open) => !open)}
      />

      {tipsOpen && <QuickTips copy={copy} onClose={() => setTipsOpen(false)} />}

      <main>
        <section className="hero" id="top">
          <div className="intro">
            <span className="eyebrow light">{copy.badge}</span>
            <h1>
              {copy.headlineA}
              <br />
              {copy.headlineB} <em>{copy.confidence}</em>
            </h1>
            <p>{copy.intro}</p>
          </div>

          <TunerPanel
            copy={copy}
            state={state}
            instrument={instrument}
            onInstrumentChange={changeInstrument}
            tuning={tuning}
            onTuningChange={changeTuning}
            running={microphone.running}
            frequency={microphone.frequency}
            errorMessage={errorMessage}
            selectedIndex={selectedIndex}
            onSelectString={setSelectedIndex}
            onToggleMicrophone={
              microphone.running ? microphone.stop : microphone.start
            }
            onPlayReferenceTone={() => {
              if (state.activeTarget) playReferenceTone(state.activeTarget.frequency);
            }}
          />
        </section>

        <GuideSection copy={copy} />
        <FaqSection copy={copy} />
      </main>

      <SiteFooter copy={copy} />

      <button
        className="feedback-launcher"
        type="button"
        onClick={() => setFeedbackOpen(true)}
      >
        <span aria-hidden="true">＋</span>
        {copy.feedbackLabel}
      </button>

      {feedbackOpen && (
        <FeedbackDialog
          copy={copy}
          locale={locale}
          instrument={instrument}
          tuning={tuning}
          onClose={closeFeedback}
        />
      )}
    </div>
  );
}

type PreferenceSetters = {
  detectLocale: boolean;
  setLocale: (locale: Locale) => void;
  setTheme: (theme: ThemePreference) => void;
  setInstrument: (instrument: Instrument) => void;
  setTuning: (tuning: TuningName) => void;
};

/**
 * Restore saved preferences once, after hydration.
 *
 * The work is deferred to a microtask so the first client render matches the
 * server HTML exactly; applying stored values during hydration would make React
 * report a mismatch.
 */
function useStoredPreferences({
  detectLocale,
  setLocale,
  setTheme,
  setInstrument,
  setTuning,
}: PreferenceSetters): void {
  useEffect(() => {
    let cancelled = false;

    queueMicrotask(() => {
      if (cancelled) return;

      // `/en`, `/es` and `/ja` state their language in the URL and win over
      // anything stored; only `/` is free to adopt a preference.
      if (detectLocale) {
        const preferred =
          preferences.readLocale() ?? matchBrowserLocale(navigator.language);
        if (preferred) setLocale(preferred);
      }

      const theme = preferences.readTheme();
      if (theme) setTheme(theme);

      const instrument = preferences.readInstrument();
      if (instrument) setInstrument(instrument);

      const tuning = preferences.readTuning();
      if (tuning) setTuning(tuning);
    });

    return () => {
      cancelled = true;
    };
  }, [detectLocale, setLocale, setTheme, setInstrument, setTuning]);
}

/** Reflect the theme preference on `<html>`, following the OS while on "system". */
function useAppliedTheme(theme: ThemePreference): void {
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      const resolved = theme === "system" ? (media.matches ? "dark" : "light") : theme;
      document.documentElement.dataset.theme = resolved;
      document.documentElement.style.colorScheme = resolved;
    };

    applyTheme();
    media.addEventListener("change", applyTheme);
    return () => media.removeEventListener("change", applyTheme);
  }, [theme]);
}

/**
 * Keep `<html lang>` in step with the interface language. The server-rendered
 * markup already carries the right language on the page wrapper; this updates
 * the document element for assistive technology after a client-side change.
 */
function useDocumentLanguage(locale: Locale): void {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
}
