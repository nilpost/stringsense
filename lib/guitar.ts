/**
 * Guitar domain model: instruments, tunings and the pitch maths used to turn a
 * detected frequency into "tighten" / "loosen" guidance.
 *
 * This module is pure — no DOM, no Web Audio — so it can be unit tested and
 * rendered on the server.
 */

/** Guitar families StringSense offers guidance for. */
export type Instrument = "classical" | "electric";

/** All selectable instruments, in display order. */
export const INSTRUMENTS: readonly Instrument[] = ["classical", "electric"];

export function isInstrument(value: unknown): value is Instrument {
  return value === "classical" || value === "electric";
}

/** Tunings the app can guide the player through. */
export type TuningName = "Standard" | "Drop D" | "Half step down";

/**
 * One string of a tuning.
 *
 * `label` is the string number printed on the fretboard (6 = thickest,
 * 1 = thinnest), which is independent of the array order.
 */
export type NoteTarget = {
  /** Note name, using flats where applicable (e.g. `E♭`). */
  note: string;
  /** Scientific pitch notation octave, e.g. `2` in `E2`. */
  octave: number;
  /** Target fundamental frequency in Hz at A4 = 440 Hz. */
  frequency: number;
  /** Printed string number: 6 is the thickest string, 1 the thinnest. */
  label: number;
};

/** Target notes per tuning, ordered thickest string first. */
export const TUNINGS: Record<TuningName, readonly NoteTarget[]> = {
  Standard: [
    { note: "E", octave: 2, frequency: 82.41, label: 6 },
    { note: "A", octave: 2, frequency: 110, label: 5 },
    { note: "D", octave: 3, frequency: 146.83, label: 4 },
    { note: "G", octave: 3, frequency: 196, label: 3 },
    { note: "B", octave: 3, frequency: 246.94, label: 2 },
    { note: "E", octave: 4, frequency: 329.63, label: 1 },
  ],
  "Drop D": [
    { note: "D", octave: 2, frequency: 73.42, label: 6 },
    { note: "A", octave: 2, frequency: 110, label: 5 },
    { note: "D", octave: 3, frequency: 146.83, label: 4 },
    { note: "G", octave: 3, frequency: 196, label: 3 },
    { note: "B", octave: 3, frequency: 246.94, label: 2 },
    { note: "E", octave: 4, frequency: 329.63, label: 1 },
  ],
  "Half step down": [
    { note: "E♭", octave: 2, frequency: 77.78, label: 6 },
    { note: "A♭", octave: 2, frequency: 103.83, label: 5 },
    { note: "D♭", octave: 3, frequency: 138.59, label: 4 },
    { note: "G♭", octave: 3, frequency: 185, label: 3 },
    { note: "B♭", octave: 3, frequency: 233.08, label: 2 },
    { note: "E♭", octave: 4, frequency: 311.13, label: 1 },
  ],
};

/** All tuning names, in the order they appear in the tuning picker. */
export const TUNING_NAMES = Object.keys(TUNINGS) as TuningName[];

/** Tuning used before the player picks one. */
export const DEFAULT_TUNING: TuningName = "Standard";

export function isTuningName(value: unknown): value is TuningName {
  // `Object.hasOwn`, not `in`: `in` would also accept prototype keys such as
  // "toString", which a tampered localStorage value could supply.
  return typeof value === "string" && Object.hasOwn(TUNINGS, value);
}

/** A string within this many cents of its target is treated as in tune. */
export const IN_TUNE_CENTS = 4;

/** Within this many cents the player only needs a very small adjustment. */
export const CLOSE_CENTS = 12;

/** Widest deviation the meter renders before the pointer pins to an edge. */
export const METER_RANGE_CENTS = 50;

/**
 * Distance from `frequency` to `targetFrequency` in cents (1/100th of a
 * semitone). Negative means flat (tighten the string), positive means sharp.
 */
export function centsBetween(frequency: number, targetFrequency: number): number {
  return 1200 * Math.log2(frequency / targetFrequency);
}

/**
 * Index of the string in `targets` whose pitch is closest to `frequency`,
 * or `null` when there is nothing to compare against.
 */
export function closestStringIndex(
  frequency: number | null,
  targets: readonly NoteTarget[],
): number | null {
  if (!frequency || targets.length === 0) return null;

  let closest = 0;
  let smallestDistance = Infinity;
  targets.forEach((target, index) => {
    const distance = Math.abs(centsBetween(frequency, target.frequency));
    if (distance < smallestDistance) {
      smallestDistance = distance;
      closest = index;
    }
  });

  return closest;
}
