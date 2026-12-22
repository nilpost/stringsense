"use client";

import { isInstrument, isTuningName, type Instrument, type TuningName } from "./guitar";
import { isLocale, type Locale } from "@/i18n";

/**
 * Player preferences persisted in `localStorage`.
 *
 * Only interface choices are stored — no audio, no identifiers, nothing that
 * leaves the device. Every read is validated so a stale or hand-edited value
 * can never widen a type at runtime.
 */

/** How the interface picks between light and dark. */
export type ThemePreference = "system" | "light" | "dark";

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === "system" || value === "light" || value === "dark";
}

const KEYS = {
  language: "stringsense-language",
  theme: "stringsense-theme",
  instrument: "stringsense-instrument",
  tuning: "stringsense-tuning",
} as const;

/** Read a stored value, returning `null` when absent, invalid or unreadable. */
function read<T>(key: string, isValid: (value: unknown) => value is T): T | null {
  try {
    const stored = localStorage.getItem(key);
    return isValid(stored) ? stored : null;
  } catch {
    // Safari private browsing and blocked storage both throw here.
    return null;
  }
}

function write(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Preferences are a convenience; failing to persist must not break tuning.
  }
}

export const preferences = {
  readLocale: () => read(KEYS.language, isLocale),
  writeLocale: (value: Locale) => write(KEYS.language, value),

  readTheme: () => read(KEYS.theme, isThemePreference),
  writeTheme: (value: ThemePreference) => write(KEYS.theme, value),

  readInstrument: () => read(KEYS.instrument, isInstrument),
  writeInstrument: (value: Instrument) => write(KEYS.instrument, value),

  readTuning: () => read(KEYS.tuning, isTuningName),
  writeTuning: (value: TuningName) => write(KEYS.tuning, value),
};
