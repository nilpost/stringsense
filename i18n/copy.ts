import type { TuningName } from "@/lib/guitar";

/** A question and answer rendered in the on-page FAQ. */
export type FaqEntry = {
  question: string;
  answer: string;
};

/**
 * Every user-facing string in StringSense.
 *
 * Each locale file implements this type in full, so adding a string here is a
 * compile error until all three languages provide a translation. Keys are
 * grouped by where they appear on the page.
 */
export type Copy = {
  // Header, preferences and quick tips
  language: string;
  appearance: string;
  system: string;
  light: string;
  dark: string;
  how: string;
  openTips: string;
  closeTips: string;
  quickTip: string;
  quickTipBody: string;
  home: string;

  // Hero
  badge: string;
  headlineA: string;
  headlineB: string;
  confidence: string;
  intro: string;

  // Instrument and tuning pickers
  guitarType: string;
  classical: string;
  electric: string;
  tuning: string;
  tuningNames: Record<TuningName, string>;

  // Live tuner readout
  listening: string;
  waiting: string;
  micOff: string;
  playOpen: string;
  noPitch: string;
  fromTarget: string;
  tooLow: string;
  inTune: string;
  tooHigh: string;

  // Guidance headline and supporting detail, by tuning state
  startDirection: string;
  pluckDirection: string;
  tunedDirection: string;
  tightenDirection: string;
  loosenDirection: string;
  startDetail: string;
  pluckDetail: string;
  tunedDetail: string;
  closeDetail: string;
  adjustDetail: string;

  // Microphone and reference-tone controls
  micStart: string;
  micStop: string;
  micDenied: string;
  micFailed: string;
  electricTip: string;
  hearNote: string;
  chooseString: string;

  // String selector
  yourStrings: string;
  autoDetecting: string;
  useAuto: string;
  thickest: string;
  thinnest: string;
  string: string;
  /** String ordinals, thickest (6th) to thinnest (1st) in printed order. */
  ordinals: readonly [string, string, string, string, string, string];

  // Three-step guide
  guideEyebrow: string;
  guideA: string;
  guideB: string;
  step1Title: string;
  step1Text: string;
  step2Title: string;
  step2Text: string;
  step3Title: string;
  step3Text: string;

  // FAQ
  faqEyebrow: string;
  faqTitle: string;
  faqIntro: string;
  faqs: readonly FaqEntry[];

  // Feedback form
  feedbackLabel: string;
  feedbackClose: string;
  feedbackEyebrow: string;
  feedbackTitle: string;
  feedbackIntro: string;
  feedbackType: string;
  feedbackSuggestion: string;
  feedbackBug: string;
  feedbackSubject: string;
  feedbackSubjectPlaceholder: string;
  feedbackDetails: string;
  feedbackDetailsPlaceholder: string;
  feedbackContext: string;
  feedbackContextPlaceholder: string;
  feedbackPublic: string;
  feedbackSubmit: string;
  feedbackViewInbox: string;

  // Footer
  footer: string;
  back: string;
};
