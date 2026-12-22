import assert from "node:assert/strict";
import test from "node:test";
import {
  MAX_DETECTABLE_HZ,
  MIN_DETECTABLE_HZ,
  detectPitch,
} from "../../lib/pitch-detection.ts";
import { TUNINGS, centsBetween } from "../../lib/guitar.ts";

const SAMPLE_RATE = 48_000;
const BUFFER_LENGTH = 4096;

/**
 * A plucked string is not a pure sine, so the fixtures add a few harmonics at
 * decaying amplitudes. That is what the autocorrelation has to see through.
 */
function pluckedString(frequency: number, amplitude = 0.5): Float32Array {
  const buffer = new Float32Array(BUFFER_LENGTH);

  for (let i = 0; i < buffer.length; i++) {
    const t = i / SAMPLE_RATE;
    buffer[i] =
      amplitude *
      (Math.sin(2 * Math.PI * frequency * t) +
        0.5 * Math.sin(2 * Math.PI * 2 * frequency * t) +
        0.25 * Math.sin(2 * Math.PI * 3 * frequency * t));
  }

  return buffer;
}

test("detects every string of every tuning within a cent", () => {
  for (const [tuning, targets] of Object.entries(TUNINGS)) {
    for (const target of targets) {
      const detected = detectPitch(pluckedString(target.frequency), SAMPLE_RATE);

      assert.notEqual(
        detected,
        null,
        `${tuning} ${target.note}${target.octave} was not detected`,
      );
      assert.ok(
        Math.abs(centsBetween(detected!, target.frequency)) < 1,
        `${tuning} ${target.note}${target.octave}: detected ${detected}Hz, expected ${target.frequency}Hz`,
      );
    }
  }
});

test("reports no pitch for silence and for near-silent input", () => {
  assert.equal(detectPitch(new Float32Array(BUFFER_LENGTH), SAMPLE_RATE), null);
  assert.equal(detectPitch(pluckedString(110, 0.001), SAMPLE_RATE), null);
});

test("reports no pitch for noise", () => {
  const noise = new Float32Array(BUFFER_LENGTH);
  // Deterministic pseudo-random noise, so the test cannot flake.
  let seed = 1;
  for (let i = 0; i < noise.length; i++) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    noise[i] = (seed / 2147483648) * 2 - 1;
  }

  assert.equal(detectPitch(noise, SAMPLE_RATE), null);
});

test("detects pitches near the top of the range without dropping an octave", () => {
  // Above the highest guitar string, where the usable lags get short and the
  // correlation peaks sit close together. Guards the peak-picking rule against
  // settling on a subharmonic here.
  for (const frequency of [MAX_DETECTABLE_HZ - 5, 420, 400, 350]) {
    const detected = detectPitch(pluckedString(frequency), SAMPLE_RATE);

    assert.notEqual(detected, null, `${frequency}Hz was not detected`);
    assert.ok(
      Math.abs(centsBetween(detected!, frequency)) < 10,
      `${frequency}Hz: detected ${detected}Hz`,
    );
  }
});

test("stays inside the guitar frequency range it advertises", () => {
  const detected = detectPitch(pluckedString(196), SAMPLE_RATE);

  assert.ok(detected !== null);
  assert.ok(detected >= MIN_DETECTABLE_HZ && detected <= MAX_DETECTABLE_HZ);
});

test("handles degenerate input without throwing", () => {
  assert.equal(detectPitch(new Float32Array(0), SAMPLE_RATE), null);
  assert.equal(detectPitch(pluckedString(110), 0), null);
  assert.equal(detectPitch(new Float32Array(4), SAMPLE_RATE), null);
});
