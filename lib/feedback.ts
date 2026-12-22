/**
 * Builds the prefilled GitHub issue that the in-app feedback form opens.
 *
 * Privacy note: the report is assembled entirely in the browser and opened in a
 * new tab so the reporter reviews and publishes it from their own GitHub
 * account. StringSense stores no GitHub credential and submits nothing on their
 * behalf. Only the non-sensitive app context listed in `FeedbackReport` is
 * attached, and the form warns the reporter that the issue will be public.
 */

import { FEEDBACK_NEW_ISSUE_URL } from "./site";
import type { Instrument, TuningName } from "./guitar";
import type { Locale } from "@/i18n";

export type FeedbackKind = "suggestion" | "bug";

export type FeedbackReport = {
  kind: FeedbackKind;
  /** Issue title written by the reporter. */
  subject: string;
  /** Main description written by the reporter. */
  details: string;
  /** Optional reproduction steps or extra context. */
  context: string;
  /** Localized section headings, so the issue reads in the reporter's language. */
  labels: { kind: string; context: string };
  /** Non-sensitive app state that helps triage. */
  appContext: {
    locale: Locale;
    instrument: Instrument;
    tuning: TuningName;
    pageUrl: string;
    userAgent: string;
    submittedAt: string;
  };
};

/**
 * GitHub rejects prefilled issue links whose total URL exceeds roughly 8 KB, so
 * the body is capped well below that. The reporter can always paste more once
 * the issue is open.
 */
const MAX_BODY_LENGTH = 6000;

/** Compose the issue body shown to the reporter before they publish it. */
export function buildIssueBody(report: FeedbackReport): string {
  const { labels, appContext } = report;

  const body = [
    `## ${labels.kind}`,
    "",
    report.details.trim(),
    "",
    `## ${labels.context}`,
    "",
    report.context.trim() || "Not provided.",
    "",
    "## App context",
    "",
    `- Interface language: ${appContext.locale}`,
    `- Guitar mode: ${appContext.instrument}`,
    `- Tuning: ${appContext.tuning}`,
    `- Page: ${appContext.pageUrl}`,
    `- Browser: ${appContext.userAgent}`,
    `- Submitted: ${appContext.submittedAt}`,
    "",
    "---",
    "Submitted from the StringSense feedback form.",
  ].join("\n");

  return body.length > MAX_BODY_LENGTH
    ? `${body.slice(0, MAX_BODY_LENGTH)}\n\n_Report truncated to fit a GitHub issue link._`
    : body;
}

/** Build the prefilled `new issue` URL for the public feedback repository. */
export function buildFeedbackIssueUrl(report: FeedbackReport): string {
  const prefix = report.kind === "bug" ? "[Bug]" : "[Suggestion]";
  const url = new URL(FEEDBACK_NEW_ISSUE_URL);

  url.searchParams.set("title", `${prefix} ${report.subject.trim()}`);
  url.searchParams.set("body", buildIssueBody(report));
  url.searchParams.set("labels", `from-app,${report.kind}`);

  return url.toString();
}
