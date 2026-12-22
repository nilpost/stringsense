import type { Copy } from "@/i18n";
import type { NoteTarget } from "@/lib/guitar";

type Props = {
  copy: Copy;
  running: boolean;
  hasSignal: boolean;
  frequency: number | null;
  target: NoteTarget | null;
};

/**
 * Microphone status line plus the large note name and detected frequency.
 * The readout is a polite live region so screen readers announce the note
 * without interrupting whatever the user is doing.
 */
export function NoteReadout({
  copy,
  running,
  hasSignal,
  frequency,
  target,
}: Props) {
  const status = running
    ? hasSignal
      ? copy.listening
      : copy.waiting
    : copy.micOff;

  return (
    <>
      <div className="listening-line">
        <span className={`live-dot ${running ? "on" : ""}`} />
        {status}
      </div>

      <div className="note-readout" aria-live="polite">
        <span className="note">{target?.note ?? "—"}</span>
        <span className="octave">{target?.octave ?? ""}</span>
        <span className="hz">
          {frequency ? `${frequency.toFixed(1)} Hz` : copy.playOpen}
        </span>
      </div>
    </>
  );
}
