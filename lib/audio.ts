/**
 * Browser audio helpers.
 *
 * Everything here touches Web Audio and therefore only runs in the browser.
 */

type WebkitWindow = typeof globalThis & {
  webkitAudioContext?: typeof AudioContext;
};

/**
 * Create an `AudioContext`, falling back to the prefixed constructor still
 * used by older iOS Safari builds.
 *
 * @throws When the browser exposes no Web Audio implementation at all.
 */
export function createAudioContext(): AudioContext {
  const AudioContextClass =
    window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;

  if (!AudioContextClass) throw new Error("Web Audio is unsupported");

  return new AudioContextClass();
}

/** Close an `AudioContext`, ignoring the rejection when it is already closed. */
export function closeAudioContext(context: AudioContext | null): void {
  context?.close().catch(() => undefined);
}

/** Duration of the plucked reference note, in seconds. */
const TONE_DURATION_SECONDS = 1.6;

/**
 * Play a short reference tone at `frequency` so the player can hear the target
 * note. The oscillator fades in and decays away to avoid a click, and the
 * context is torn down once playback ends.
 */
export function playReferenceTone(frequency: number): void {
  let context: AudioContext;
  try {
    context = createAudioContext();
  } catch {
    return;
  }

  const gain = context.createGain();
  const oscillator = context.createOscillator();
  const startTime = context.currentTime;

  oscillator.type = "triangle";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(0.18, startTime + 0.04);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    startTime + TONE_DURATION_SECONDS,
  );

  oscillator.connect(gain).connect(context.destination);
  oscillator.onended = () => closeAudioContext(context);
  oscillator.start();
  oscillator.stop(startTime + TONE_DURATION_SECONDS + 0.05);
}
