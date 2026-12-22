import type { Copy } from "@/i18n";
import { TUNING_NAMES, type Instrument, type TuningName } from "@/lib/guitar";

type Props = {
  copy: Copy;
  instrument: Instrument;
  onInstrumentChange: (instrument: Instrument) => void;
  tuning: TuningName;
  onTuningChange: (tuning: TuningName) => void;
};

/** Guitar-type toggle and tuning picker at the top of the tuner card. */
export function TuningControls({
  copy,
  instrument,
  onInstrumentChange,
  tuning,
  onTuningChange,
}: Props) {
  return (
    <div className="controls-row">
      <div className="segmented" aria-label={copy.guitarType}>
        <button
          type="button"
          className={instrument === "classical" ? "active" : ""}
          aria-pressed={instrument === "classical"}
          onClick={() => onInstrumentChange("classical")}
        >
          <span aria-hidden="true">◖</span>
          {copy.classical}
        </button>
        <button
          type="button"
          className={instrument === "electric" ? "active" : ""}
          aria-pressed={instrument === "electric"}
          onClick={() => onInstrumentChange("electric")}
        >
          <span aria-hidden="true">ϟ</span>
          {copy.electric}
        </button>
      </div>

      <label className="tuning-select">
        <span>{copy.tuning}</span>
        <select
          value={tuning}
          onChange={(event) => onTuningChange(event.target.value as TuningName)}
        >
          {TUNING_NAMES.map((name) => (
            <option key={name} value={name}>
              {copy.tuningNames[name]}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
