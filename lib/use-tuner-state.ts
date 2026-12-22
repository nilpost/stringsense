"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  CLOSE_CENTS,
  IN_TUNE_CENTS,
  METER_RANGE_CENTS,
  TUNINGS,
  centsBetween,
  closestStringIndex,
  type NoteTarget,
  type TuningName,
} from "./guitar";

/** Everything the tuner UI needs to describe the current string, derived state only. */
export type TunerState = {
  /** Target notes for the selected tuning, thickest string first. */
  targets: readonly NoteTarget[];
  /** String being tuned: the manual selection, or the closest detected string. */
  activeIndex: number | null;
  activeTarget: NoteTarget | null;
  /** Distance from the target in cents, or `null` when nothing is detected. */
  cents: number | null;
  /** `cents` clamped to the meter's visible range. */
  boundedCents: number;
  /** True while the microphone is on and a pitch is being detected. */
  hasSignal: boolean;
  isTuned: boolean;
  isClose: boolean;
};

type Options = {
  tuning: TuningName;
  frequency: number | null;
  running: boolean;
  /** Manually chosen string index, or `null` to auto-detect. */
  selectedIndex: number | null;
};

/**
 * Turn a detected frequency into the tuning state for the selected string, and
 * buzz the device once each time a string first lands in tune.
 */
export function useTunerState({
  tuning,
  frequency,
  running,
  selectedIndex,
}: Options): TunerState {
  const targets = TUNINGS[tuning];

  const detectedIndex = useMemo(
    () => closestStringIndex(frequency, targets),
    [frequency, targets],
  );

  const activeIndex = selectedIndex ?? detectedIndex;
  const activeTarget = activeIndex === null ? null : targets[activeIndex];
  const cents =
    frequency && activeTarget
      ? Math.round(centsBetween(frequency, activeTarget.frequency))
      : null;

  const isTuned = cents !== null && Math.abs(cents) <= IN_TUNE_CENTS;
  const isClose = cents !== null && Math.abs(cents) <= CLOSE_CENTS;

  useTunedHaptic({ isTuned, isClose, tuning, activeIndex });

  return {
    targets,
    activeIndex,
    activeTarget,
    cents,
    boundedCents: clamp(cents ?? 0, -METER_RANGE_CENTS, METER_RANGE_CENTS),
    hasSignal: running && frequency !== null,
    isTuned,
    isClose,
  };
}

/**
 * Vibrate once when a string reaches pitch. The confirmation is armed again
 * only after the string drifts away from the target, so holding a tuned string
 * does not buzz on every frame.
 */
function useTunedHaptic({
  isTuned,
  isClose,
  tuning,
  activeIndex,
}: Pick<TunerState, "isTuned" | "isClose"> & {
  tuning: TuningName;
  activeIndex: number | null;
}): void {
  const lastTunedRef = useRef<string | null>(null);

  useEffect(() => {
    const tunedKey =
      isTuned && activeIndex !== null ? `${tuning}-${activeIndex}` : null;

    if (tunedKey && tunedKey !== lastTunedRef.current) {
      if ("vibrate" in navigator) navigator.vibrate(40);
      lastTunedRef.current = tunedKey;
    } else if (!isClose) {
      lastTunedRef.current = null;
    }
  }, [isTuned, isClose, tuning, activeIndex]);
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
