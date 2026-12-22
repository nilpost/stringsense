import type { Copy } from "@/i18n";

type Props = {
  copy: Copy;
  onClose: () => void;
};

/** Floating panel with a single practical tip, toggled from the header. */
export function QuickTips({ copy, onClose }: Props) {
  return (
    <aside className="quick-tips" id="quick-tips">
      <button type="button" aria-label={copy.closeTips} onClick={onClose}>
        ×
      </button>
      <span className="eyebrow">{copy.quickTip}</span>
      <p>{copy.quickTipBody}</p>
    </aside>
  );
}
