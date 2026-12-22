import type { Copy } from "@/i18n";
import type { Instrument, TuningName } from "@/lib/guitar";
import type { TunerState } from "@/lib/use-tuner-state";
import { NoteReadout } from "./note-readout";
import { StringGrid } from "./string-grid";
import { TuningControls } from "./tuning-controls";
import { TuningMeter } from "./tuning-meter";

type Props = {
  copy: Copy;
  state: TunerState;
  instrument: Instrument;
  onInstrumentChange: (instrument: Instrument) => void;
  tuning: TuningName;
  onTuningChange: (tuning: TuningName) => void;
  running: boolean;
  frequency: number | null;
  /** Localized microphone error, or an empty string when there is none. */
  errorMessage: string;
  selectedIndex: number | null;
  onSelectString: (index: number | null) => void;
  onToggleMicrophone: () => void;
  onPlayReferenceTone: () => void;
};

/** The tuner card: controls, live readout, guidance, and the string picker. */
export function TunerPanel({
  copy,
  state,
  instrument,
  onInstrumentChange,
  tuning,
  onTuningChange,
  running,
  frequency,
  errorMessage,
  selectedIndex,
  onSelectString,
  onToggleMicrophone,
  onPlayReferenceTone,
}: Props) {
  const { activeTarget, cents, hasSignal, isTuned } = state;
  const instruction = describeInstruction(copy, state, running);

  return (
    <div className={`tuner-card ${isTuned ? "tuned" : ""}`}>
      <TuningControls
        copy={copy}
        instrument={instrument}
        onInstrumentChange={onInstrumentChange}
        tuning={tuning}
        onTuningChange={onTuningChange}
      />

      <div className="display">
        <NoteReadout
          copy={copy}
          running={running}
          hasSignal={hasSignal}
          frequency={frequency}
          target={activeTarget}
        />

        <TuningMeter
          copy={copy}
          cents={cents}
          boundedCents={state.boundedCents}
          hasSignal={hasSignal}
        />

        <div className="instruction">
          <div
            className={`direction-icon ${isTuned ? "success" : ""}`}
            aria-hidden="true"
          >
            {instruction.icon}
          </div>
          <div>
            <strong>{instruction.direction}</strong>
            <p>{instruction.detail}</p>
          </div>
        </div>

        <div className="primary-actions">
          <button
            type="button"
            className={`mic-button ${running ? "stop" : ""}`}
            onClick={onToggleMicrophone}
          >
            <span className="mic-icon" aria-hidden="true">
              {running ? "■" : "●"}
            </span>
            {running ? copy.micStop : copy.micStart}
          </button>

          <button
            type="button"
            className="tone-button"
            disabled={!activeTarget}
            onClick={onPlayReferenceTone}
          >
            <span aria-hidden="true">♪</span>
            {activeTarget ? copy.hearNote : copy.chooseString}
          </button>
        </div>

        {errorMessage && (
          <p className="error" role="alert">
            {errorMessage}
          </p>
        )}

        {instrument === "electric" && (
          <p className="electric-note">{copy.electricTip}</p>
        )}
      </div>

      <StringGrid
        copy={copy}
        targets={state.targets}
        activeIndex={state.activeIndex}
        selectedIndex={selectedIndex}
        isTuned={isTuned}
        onSelect={onSelectString}
      />
    </div>
  );
}

type Instruction = {
  /** Headline telling the player what to do next. */
  direction: string;
  /** Supporting sentence under the headline. */
  detail: string;
  /** Decorative glyph mirroring the direction. */
  icon: string;
};

/**
 * Map the tuning state onto plain-language guidance.
 *
 * A flat string reads as "too low", so the player must *tighten* it; a sharp
 * string must be *loosened*. Keeping that mapping in one place avoids the
 * classic off-by-one-direction bug.
 */
function describeInstruction(
  copy: Copy,
  { hasSignal, isTuned, isClose, cents }: TunerState,
  running: boolean,
): Instruction {
  if (!hasSignal) {
    return running
      ? { direction: copy.pluckDirection, detail: copy.pluckDetail, icon: "♪" }
      : { direction: copy.startDirection, detail: copy.startDetail, icon: "♪" };
  }

  if (isTuned) {
    return {
      direction: copy.tunedDirection,
      detail: copy.tunedDetail,
      icon: "✓",
    };
  }

  const isFlat = (cents ?? 0) < 0;
  return {
    direction: isFlat ? copy.tightenDirection : copy.loosenDirection,
    detail: isClose ? copy.closeDetail : copy.adjustDetail,
    icon: isFlat ? "↗" : "↙",
  };
}
