import type { Copy } from "./copy";

/** English (source language). */
export const en: Copy = {
  language: "Language",
  appearance: "Appearance",
  system: "System",
  light: "Light",
  dark: "Dark",
  how: "How it works",
  openTips: "Open tips",
  closeTips: "Close tips",
  quickTip: "Quick tip",
  quickTipBody:
    "Pluck near the middle of the string and tune from the thickest string to the thinnest.",
  home: "StringSense home",

  badge: "Free · No sign-up · Works in your browser",
  headlineA: "Tune every string",
  headlineB: "with",
  confidence: "confidence.",
  intro:
    "A calm, visual guitar tuner made for first-timers. Works with your computer or iPhone microphone.",

  guitarType: "Guitar type",
  classical: "Classical / acoustic",
  electric: "Electric",
  tuning: "Tuning",
  tuningNames: {
    Standard: "Standard",
    "Drop D": "Drop D",
    "Half step down": "Half step down",
  },

  listening: "Listening",
  waiting: "Waiting for a string",
  micOff: "Microphone is off",
  playOpen: "Play an open string",
  noPitch: "No pitch detected",
  fromTarget: "cents from target",
  tooLow: "Too low",
  inTune: "In tune",
  tooHigh: "Too high",

  startDirection: "Tap the button to begin",
  pluckDirection: "Pluck one open string",
  tunedDirection: "Beautiful — this string is in tune",
  tightenDirection: "Tighten the string a little",
  loosenDirection: "Loosen the string a little",
  startDetail: "We’ll listen through your microphone.",
  pluckDetail: "Let it ring clearly and keep other strings quiet.",
  tunedDetail: "Move on to the next string.",
  closeDetail: "You’re close. Make a tiny adjustment.",
  adjustDetail: "Turn the tuning peg slowly, then pluck again.",

  micStart: "Use my microphone",
  micStop: "Stop listening",
  micDenied:
    "Microphone access is off. Allow it in your browser settings, then try again.",
  micFailed:
    "Microphone access failed. Try Safari on iPhone or Chrome on a computer.",
  electricTip:
    "Electric guitar tip: tune in a quiet room, or place your phone near the amp.",
  hearNote: "Hear this note",
  chooseString: "Select a string to hear its note",

  yourStrings: "Your strings",
  autoDetecting: "Auto-detecting",
  useAuto: "Use auto-detect",
  thickest: "Thickest",
  thinnest: "Thinnest",
  string: "String",
  ordinals: ["1st", "2nd", "3rd", "4th", "5th", "6th"],

  guideEyebrow: "Your first tune-up",
  guideA: "Three small steps.",
  guideB: "That’s all there is to it.",
  step1Title: "Allow the microphone",
  step1Text:
    "Your sound stays on your device. Nothing is recorded or uploaded.",
  step2Title: "Pluck one open string",
  step2Text:
    "Don’t press any frets. Let one string ring while muting the others.",
  step3Title: "Follow the direction",
  step3Text:
    "Tighten if it’s low, loosen if it’s high, and stop when the meter turns green.",

  faqEyebrow: "Guitar tuning answers",
  faqTitle: "Everything you need for a clean first tune.",
  faqIntro:
    "Short, practical answers for acoustic, classical, and electric guitar players.",
  faqs: [
    {
      question: "How do I tune a guitar online?",
      answer:
        "Choose your guitar and tuning, allow microphone access, then pluck one open string at a time. Tighten the string when the meter says the note is low, loosen it when the note is high, and stop when the center turns green.",
    },
    {
      question: "What are the notes for standard guitar tuning?",
      answer:
        "From the thickest sixth string to the thinnest first string, standard tuning is E2, A2, D3, G3, B3, E4.",
    },
    {
      question:
        "Does this tuner work with electric, acoustic, and classical guitars?",
      answer:
        "Yes. Acoustic and classical guitars can be heard directly by the microphone. For an electric guitar, tune in a quiet space or place the microphone near your amplifier.",
    },
    {
      question: "Is my microphone audio recorded or uploaded?",
      answer:
        "No. StringSense analyzes the pitch in your browser on your device. The app does not record or upload your guitar audio.",
    },
  ],

  feedbackLabel: "Suggestions & bugs",
  feedbackClose: "Close feedback form",
  feedbackEyebrow: "Help shape StringSense",
  feedbackTitle: "What should we improve?",
  feedbackIntro:
    "Share an idea or report a problem. Your report will become a public GitHub issue for the improvement backlog.",
  feedbackType: "Report type",
  feedbackSuggestion: "Suggestion",
  feedbackBug: "Bug report",
  feedbackSubject: "Short title",
  feedbackSubjectPlaceholder: "Example: Add open G tuning",
  feedbackDetails: "What would you like us to know?",
  feedbackDetailsPlaceholder: "Describe the idea, error, or expected result.",
  feedbackContext: "Steps or extra context",
  feedbackContextPlaceholder:
    "For bugs, explain what you did before the problem appeared.",
  feedbackPublic:
    "Public report: do not include passwords, email addresses, recordings, or other private information. The selected language, guitar mode, tuning, page, and browser details will be included to help review the report.",
  feedbackSubmit: "Review on GitHub",
  feedbackViewInbox: "View public feedback inbox",

  footer: "Made for new guitarists, one string at a time.",
  back: "Back to tuner ↑",
};
