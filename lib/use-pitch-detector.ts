"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { closeAudioContext, createAudioContext } from "./audio";
import {
  MAX_DETECTABLE_HZ,
  MIN_DETECTABLE_HZ,
  detectPitch,
} from "./pitch-detection";

/**
 * Why the microphone could not be used. The component maps these to localized
 * copy, so this module stays free of user-facing text.
 */
export type MicrophoneError = "denied" | "failed";

export type PitchDetector = {
  /** True while the microphone is open and the analysis loop is running. */
  running: boolean;
  /** Latest smoothed fundamental in Hz, or `null` when no string is ringing. */
  frequency: number | null;
  /** Set when the last `start()` attempt failed, cleared on the next attempt. */
  error: MicrophoneError | null;
  start: () => Promise<void>;
  stop: () => void;
};

/** FFT size of the analyser; also the length of each analysis window. */
const FFT_SIZE = 4096;

/** Number of recent readings the median filter smooths over. */
const SMOOTHING_WINDOW = 5;

type WakeLockSentinel = { release: () => Promise<void> };
type WakeLockNavigator = Navigator & {
  wakeLock?: { request: (type: "screen") => Promise<WakeLockSentinel> };
};

/**
 * Open the microphone and continuously estimate the pitch of what it hears.
 *
 * Audio never leaves the device: samples are read straight from an
 * `AnalyserNode` into a local buffer and discarded after each frame. Nothing is
 * recorded, buffered beyond one window, or uploaded.
 *
 * Readings are median-filtered over the last few frames so a single noisy frame
 * cannot make the needle jump.
 */
export function usePitchDetector(): PitchDetector {
  const [running, setRunning] = useState(false);
  const [frequency, setFrequency] = useState<number | null>(null);
  const [error, setError] = useState<MicrophoneError | null>(null);

  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const frameRef = useRef<number | null>(null);
  const historyRef = useRef<number[]>([]);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);

  const stop = useCallback(() => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    streamRef.current?.getTracks().forEach((track) => track.stop());
    closeAudioContext(audioContextRef.current);
    wakeLockRef.current?.release().catch(() => undefined);

    frameRef.current = null;
    streamRef.current = null;
    audioContextRef.current = null;
    wakeLockRef.current = null;
    historyRef.current = [];

    setRunning(false);
    setFrequency(null);
  }, []);

  const start = useCallback(async () => {
    setError(null);
    setFrequency(null);

    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("unsupported");

      // The browser's voice processing fights pitch detection, so disable it.
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });

      const context = createAudioContext();
      await context.resume();

      const analyser = context.createAnalyser();
      analyser.fftSize = FFT_SIZE;
      analyser.smoothingTimeConstant = 0.1;
      context.createMediaStreamSource(stream).connect(analyser);

      const buffer = new Float32Array(analyser.fftSize);
      streamRef.current = stream;
      audioContextRef.current = context;
      setRunning(true);

      requestWakeLock(wakeLockRef);

      const listen = () => {
        analyser.getFloatTimeDomainData(buffer);
        const detected = detectPitch(buffer, context.sampleRate);

        if (
          detected !== null &&
          detected >= MIN_DETECTABLE_HZ &&
          detected <= MAX_DETECTABLE_HZ
        ) {
          historyRef.current = [...historyRef.current, detected].slice(
            -SMOOTHING_WINDOW,
          );
          setFrequency(median(historyRef.current));
        }

        frameRef.current = requestAnimationFrame(listen);
      };

      listen();
    } catch (caught) {
      setError(toMicrophoneError(caught));
      stop();
    }
  }, [stop]);

  // Release the microphone if the component unmounts while still listening.
  useEffect(() => stop, [stop]);

  return { running, frequency, error, start, stop };
}

/** Keep the screen awake while tuning; silently ignored where unsupported. */
function requestWakeLock(
  target: { current: WakeLockSentinel | null },
): void {
  const wakeLock = (navigator as WakeLockNavigator).wakeLock;
  if (!wakeLock) return;

  wakeLock
    .request("screen")
    .then((sentinel) => {
      target.current = sentinel;
    })
    .catch(() => undefined);
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

/** Distinguish "the user said no" from every other microphone failure. */
function toMicrophoneError(caught: unknown): MicrophoneError {
  if (!(caught instanceof Error)) return "failed";
  if (caught.name === "NotAllowedError" || caught.name === "SecurityError") {
    return "denied";
  }

  const message = caught.message;
  return message.includes("denied") ||
    message.includes("Permission") ||
    message.includes("NotAllowed")
    ? "denied"
    : "failed";
}
