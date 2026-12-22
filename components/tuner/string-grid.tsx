import type { Copy } from "@/i18n";
import type { NoteTarget } from "@/lib/guitar";

type Props = {
  copy: Copy;
  targets: readonly NoteTarget[];
  activeIndex: number | null;
  /** Manually chosen string, or `null` while auto-detecting. */
  selectedIndex: number | null;
  isTuned: boolean;
  onSelect: (index: number | null) => void;
};

/**
 * The six strings of the current tuning. Selecting one pins the tuner to that
 * string; the "auto-detect" control hands the choice back to the microphone.
 */
export function StringGrid({
  copy,
  targets,
  activeIndex,
  selectedIndex,
  isTuned,
  onSelect,
}: Props) {
  const autoDetecting = selectedIndex === null;

  return (
    <div className="strings-section">
      <div className="strings-heading">
        <span>{copy.yourStrings}</span>
        <button
          type="button"
          className={autoDetecting ? "auto-active" : ""}
          aria-pressed={autoDetecting}
          onClick={() => onSelect(null)}
        >
          {autoDetecting ? copy.autoDetecting : copy.useAuto}
        </button>
      </div>

      <div className="strings-grid">
        {targets.map((target, index) => {
          const active = activeIndex === index;
          const done = active && isTuned;
          const thickness =
            index === 0
              ? copy.thickest
              : index === targets.length - 1
                ? copy.thinnest
                : copy.string;

          return (
            <button
              key={`${target.note}${target.octave}`}
              type="button"
              className={`${active ? "active" : ""} ${done ? "done" : ""}`}
              aria-pressed={selectedIndex === index}
              onClick={() => onSelect(index)}
            >
              <small>{copy.ordinals[target.label - 1]}</small>
              <strong>
                {target.note}
                <sup>{target.octave}</sup>
              </strong>
              <span>{thickness}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
