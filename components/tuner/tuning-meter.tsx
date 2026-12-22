import type { Copy } from "@/i18n";
import { METER_RANGE_CENTS } from "@/lib/guitar";

/** Number of tick marks drawn under the meter rail. */
const TICK_COUNT = 21;

type Props = {
  copy: Copy;
  /** Signed distance from the target in cents, or `null` when nothing is heard. */
  cents: number | null;
  /** `cents` clamped to the meter range, used to position the pointer. */
  boundedCents: number;
  hasSignal: boolean;
};

/**
 * Horizontal "too low / in tune / too high" meter.
 *
 * The pointer is positioned as a percentage across the rail, where the centre
 * (50%) is the target pitch and each edge is `METER_RANGE_CENTS` away from it.
 */
export function TuningMeter({ copy, cents, boundedCents, hasSignal }: Props) {
  const pointerPercent = boundedCents + METER_RANGE_CENTS;

  return (
    <div
      className="meter"
      aria-label={cents === null ? copy.noPitch : `${cents} ${copy.fromTarget}`}
    >
      <div className="meter-labels">
        <span>{copy.tooLow}</span>
        <span>{copy.inTune}</span>
        <span>{copy.tooHigh}</span>
      </div>

      <div className="meter-rail">
        <div className="safe-zone" />
        <div
          className={`meter-pointer ${hasSignal ? "visible" : ""}`}
          style={{ left: `${pointerPercent}%` }}
        >
          <span>{cents !== null ? `${cents > 0 ? "+" : ""}${cents}¢` : ""}</span>
        </div>
      </div>

      <div className="ticks" aria-hidden="true">
        {Array.from({ length: TICK_COUNT }).map((_, index) => (
          <i key={index} />
        ))}
      </div>
    </div>
  );
}
