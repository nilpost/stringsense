"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Copy, Locale } from "@/i18n";
import { buildFeedbackIssueUrl, type FeedbackKind } from "@/lib/feedback";
import type { Instrument, TuningName } from "@/lib/guitar";
import { FEEDBACK_ISSUES_URL } from "@/lib/site";

type Props = {
  copy: Copy;
  locale: Locale;
  instrument: Instrument;
  tuning: TuningName;
  onClose: () => void;
};

/**
 * Modal form that prepares a public GitHub issue.
 *
 * Nothing is sent from here: submitting opens a prefilled issue in a new tab so
 * the reporter reviews the exact wording and publishes it from their own
 * account. The visible notice above the submit button says so.
 */
export function FeedbackDialog({
  copy,
  locale,
  instrument,
  tuning,
  onClose,
}: Props) {
  const [kind, setKind] = useState<FeedbackKind>("suggestion");
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");
  const [context, setContext] = useState("");
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useDialogBehavior(onClose, closeButtonRef);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const url = buildFeedbackIssueUrl({
      kind,
      subject,
      details,
      context,
      labels: {
        kind: kind === "bug" ? copy.feedbackBug : copy.feedbackSuggestion,
        context: copy.feedbackContext,
      },
      appContext: {
        locale,
        instrument,
        tuning,
        pageUrl: window.location.href,
        userAgent: navigator.userAgent,
        submittedAt: new Date().toISOString(),
      },
    });

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="feedback-backdrop">
      <section
        className="feedback-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="feedback-title"
      >
        <button
          ref={closeButtonRef}
          className="feedback-close"
          type="button"
          aria-label={copy.feedbackClose}
          onClick={onClose}
        >
          ×
        </button>

        <span className="eyebrow">{copy.feedbackEyebrow}</span>
        <h2 id="feedback-title">{copy.feedbackTitle}</h2>
        <p className="feedback-intro">{copy.feedbackIntro}</p>

        <form onSubmit={submit}>
          <fieldset className="feedback-type">
            <legend>{copy.feedbackType}</legend>
            <button
              type="button"
              className={kind === "suggestion" ? "active" : ""}
              aria-pressed={kind === "suggestion"}
              onClick={() => setKind("suggestion")}
            >
              {copy.feedbackSuggestion}
            </button>
            <button
              type="button"
              className={kind === "bug" ? "active" : ""}
              aria-pressed={kind === "bug"}
              onClick={() => setKind("bug")}
            >
              {copy.feedbackBug}
            </button>
          </fieldset>

          <label className="feedback-field">
            <span>{copy.feedbackSubject}</span>
            <input
              required
              maxLength={120}
              value={subject}
              placeholder={copy.feedbackSubjectPlaceholder}
              onChange={(event) => setSubject(event.target.value)}
            />
          </label>

          <label className="feedback-field">
            <span>{copy.feedbackDetails}</span>
            <textarea
              required
              maxLength={4000}
              rows={5}
              value={details}
              placeholder={copy.feedbackDetailsPlaceholder}
              onChange={(event) => setDetails(event.target.value)}
            />
          </label>

          <label className="feedback-field">
            <span>{copy.feedbackContext}</span>
            <textarea
              maxLength={2500}
              rows={3}
              value={context}
              placeholder={copy.feedbackContextPlaceholder}
              onChange={(event) => setContext(event.target.value)}
            />
          </label>

          <p className="feedback-public">
            <span aria-hidden="true">◎</span>
            {copy.feedbackPublic}
          </p>

          <div className="feedback-actions">
            <button type="submit">
              {copy.feedbackSubmit}
              <span aria-hidden="true">↗</span>
            </button>
            <a href={FEEDBACK_ISSUES_URL} target="_blank" rel="noreferrer">
              {copy.feedbackViewInbox}
            </a>
          </div>
        </form>
      </section>
    </div>
  );
}

/**
 * Modal plumbing: lock background scrolling, close on Escape, move focus into
 * the dialog on open and hand it back to the trigger on close.
 */
function useDialogBehavior(
  onClose: () => void,
  initialFocusRef: React.RefObject<HTMLElement | null>,
): void {
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    initialFocusRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      previouslyFocused?.focus?.();
    };
  }, [onClose, initialFocusRef]);
}
