/**
 * Monophonic pitch detection via normalised autocorrelation.
 *
 * The algorithm is deliberately simple and dependency-free: it correlates the
 * time-domain buffer against delayed copies of itself, chooses the lag of the
 * first strong correlation peak, then refines that lag with a parabolic
 * interpolation so the result is not quantised to whole samples.
 *
 * It is pure and synchronous, which keeps it unit-testable without Web Audio.
 */

/** Lowest fundamental we search for, just below a Drop D low string (73.4 Hz). */
export const MIN_DETECTABLE_HZ = 65;

/** Highest fundamental we search for, just above a high E string (329.6 Hz). */
export const MAX_DETECTABLE_HZ = 430;

/** Buffers quieter than this RMS are treated as silence. */
const SILENCE_RMS_THRESHOLD = 0.012;

/** Minimum normalised correlation before a lag is accepted as a pitch. */
const MIN_CORRELATION = 0.72;

/**
 * How close to the strongest correlation an earlier peak must be before it is
 * preferred over it. See `chooseLag` for why this matters.
 */
const PEAK_TOLERANCE = 0.9;

/**
 * Estimate the fundamental frequency of `buffer` in Hz.
 *
 * @param buffer Time-domain samples in the range [-1, 1].
 * @param sampleRate Sample rate of `buffer` in Hz.
 * @returns The detected frequency, or `null` when the buffer is too quiet or
 *   too noisy to yield a confident result.
 */
export function detectPitch(
  buffer: Float32Array,
  sampleRate: number,
): number | null {
  if (buffer.length === 0 || sampleRate <= 0) return null;
  if (rootMeanSquare(buffer) < SILENCE_RMS_THRESHOLD) return null;

  const minLag = Math.floor(sampleRate / MAX_DETECTABLE_HZ);
  const maxLag = Math.min(
    Math.floor(sampleRate / MIN_DETECTABLE_HZ),
    Math.floor(buffer.length / 2),
  );
  if (maxLag <= minLag) return null;

  const correlations = new Float32Array(maxLag + 2);
  let bestLag = -1;
  let bestCorrelation = 0;

  for (let lag = minLag; lag <= maxLag; lag++) {
    const correlation = normalisedCorrelation(buffer, lag);
    correlations[lag] = correlation;
    if (correlation > bestCorrelation) {
      bestCorrelation = correlation;
      bestLag = lag;
    }
  }

  if (bestLag < 0 || bestCorrelation < MIN_CORRELATION) return null;

  const lag = chooseLag(correlations, minLag, maxLag, bestLag, bestCorrelation);
  const refinedLag = lag + parabolicOffset(correlations, lag);
  if (refinedLag <= 0) return null;

  return sampleRate / refinedLag;
}

/**
 * Pick the lag that corresponds to the fundamental rather than a subharmonic.
 *
 * A periodic signal correlates with itself at its period *and* at every
 * multiple of it, so taking the strongest correlation outright makes the
 * detector report an octave (or a twelfth) below the note actually played — a B
 * string reads as a low E. Preferring the first peak that comes within
 * `PEAK_TOLERANCE` of the strongest one picks the shortest period that explains
 * the signal, which is the fundamental.
 */
function chooseLag(
  correlations: Float32Array,
  minLag: number,
  maxLag: number,
  bestLag: number,
  bestCorrelation: number,
): number {
  const acceptable = bestCorrelation * PEAK_TOLERANCE;

  // Scan the whole range inclusively. The endpoints are not reachable as true
  // fundamentals today — a peak at `minLag` implies a pitch above
  // MAX_DETECTABLE_HZ, which the caller filters out — but a scan that stops
  // short of the range it was given is a trap for whoever widens that range
  // next. `correlations` is sized `maxLag + 2` and unset slots read as 0, so
  // the neighbour comparisons stay in bounds at both ends.
  for (let lag = minLag; lag <= maxLag; lag++) {
    const correlation = correlations[lag];
    const isLocalPeak =
      correlation >= correlations[lag - 1] && correlation >= correlations[lag + 1];

    if (correlation >= acceptable && isLocalPeak) return lag;
  }

  return bestLag;
}

/** Loudness of the buffer, used as a cheap silence gate. */
function rootMeanSquare(buffer: Float32Array): number {
  let sumOfSquares = 0;
  for (let i = 0; i < buffer.length; i++) sumOfSquares += buffer[i] * buffer[i];
  return Math.sqrt(sumOfSquares / buffer.length);
}

/**
 * Correlation of the buffer with itself delayed by `lag`, normalised by the
 * energy of both windows so loud and quiet plucks score comparably.
 */
function normalisedCorrelation(buffer: Float32Array, lag: number): number {
  let product = 0;
  let energyA = 0;
  let energyB = 0;

  for (let i = 0; i < buffer.length - lag; i++) {
    const a = buffer[i];
    const b = buffer[i + lag];
    product += a * b;
    energyA += a * a;
    energyB += b * b;
  }

  return product / Math.sqrt(energyA * energyB || 1);
}

/**
 * Sub-sample correction for the correlation peak, fitting a parabola through
 * the peak and its two neighbours. Without this the reported frequency steps in
 * audible jumps at higher pitches, where one sample of lag is worth several cents.
 */
function parabolicOffset(correlations: Float32Array, peakLag: number): number {
  const center = correlations[peakLag];
  const left = correlations[peakLag - 1] || center;
  const right = correlations[peakLag + 1] || center;
  const divisor = 2 * (2 * center - left - right);

  return divisor ? (right - left) / divisor : 0;
}
