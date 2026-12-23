# StringSense

A calm, visual guitar tuner for beginners. StringSense listens through the
device microphone, works out which string is ringing, and says plainly whether
to tighten it or loosen it.

![StringSense home page](docs/screenshots/home.png)

![Tuner card with the pitch meter and string picker](docs/screenshots/tuner.png)

**Live:** [tuner.postiusgroup.com](https://tuner.postiusgroup.com) ·
**Feedback:** [public inbox](https://github.com/nilpost/stringsense-feedback/issues)

Audio never leaves the device. Pitch detection runs entirely in the browser;
nothing is recorded, stored, or uploaded.

## Features

- Classical, acoustic, and electric guitar guidance
- Standard, Drop D, and half-step-down tunings
- Automatic string detection, or pin the tuner to one string
- English, Spanish, and Japanese, each on its own indexable URL
- System-aware light and dark themes with a manual override
- Reference-note playback, haptic confirmation, and screen wake-lock
- Responsive layout for computers and phones
- Built-in suggestion and bug form that opens a public GitHub issue

## Quick start

Requires Node.js `>=22.19.0`.

```bash
npm install
npm run dev      # http://localhost:5173
```

## Project layout

```
app/            Routes. Thin server components — no application logic here.
  layout.tsx      Root document, fonts, and JSON-LD structured data
  page.tsx        `/` — English, adopts a preferred language after hydration
  en|es|ja/       Canonical, crawlable page per language
  robots.ts       Crawler policy
  sitemap.ts      Multilingual sitemap with hreflang alternates
  globals.css     All styling, as hand-written CSS

components/     Presentation. One concern per file.
  string-sense.tsx  Application shell: owns preferences and the microphone
  tuner/            Tuner card: controls, readout, meter, string picker
  feedback/         Suggestion and bug dialog
  site-header.tsx, site-footer.tsx, guide-section.tsx, faq-section.tsx

lib/            Logic, framework-free and unit-testable.
  pitch-detection.ts   Autocorrelation pitch detection
  guitar.ts            Tunings, note targets, cents maths
  audio.ts             AudioContext helpers and the reference tone
  use-pitch-detector.ts  Microphone lifecycle hook
  use-tuner-state.ts     Detected pitch → guidance state
  preferences.ts       Validated localStorage access
  feedback.ts          Builds the prefilled GitHub issue
  metadata.ts, site.ts SEO metadata and public constants

i18n/           All user-facing copy, one file per language.
worker/         Cloudflare Worker entry point.
tests/          Unit tests (`tests/unit/`) and rendered-HTML tests.
docs/           Architecture, backlog, SEO, and feedback process.
```

The dependency direction is one-way: `app/` → `components/` → `lib/` and
`i18n/`. Nothing in `lib/` imports React components, and nothing in `i18n/`
imports anything but types.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Local dev server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm start` | Serve the production build locally |
| `npm run lint` | ESLint, including React and jsx-a11y rules |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test:unit` | Fast unit tests for the tuning logic |
| `npm run test:e2e` | Builds, then asserts against the rendered HTML |
| `npm test` | Unit tests, then the end-to-end tests |
| `npm run deploy` | Build and deploy to Cloudflare Workers |

## How the tuner works

1. `usePitchDetector` opens the microphone with the browser's echo
   cancellation, noise suppression, and auto-gain switched off — all three
   fight pitch detection.
2. Each animation frame it reads a 4096-sample window from an `AnalyserNode`
   and passes it to `detectPitch`.
3. `detectPitch` autocorrelates the window, picks the first strong correlation
   peak (which avoids reporting an octave below the note actually played), and
   refines the peak with parabolic interpolation.
4. Readings are median-filtered over five frames so one noisy frame cannot make
   the needle jump.
5. `useTunerState` converts the frequency to a distance in cents from the
   nearest string in the selected tuning, and the UI turns that into "tighten",
   "loosen", or "in tune".

## Architecture and docs

- [docs/architecture.md](docs/architecture.md) — how the pieces fit together
- [docs/backlog.md](docs/backlog.md) — prioritized improvement backlog
- [docs/seo-strategy.md](docs/seo-strategy.md) — search and AI-search plan
- [docs/feedback-workflow.md](docs/feedback-workflow.md) — triage process
- [CONTRIBUTING.md](CONTRIBUTING.md) — how to propose a change
- [SECURITY.md](SECURITY.md) — how to report a vulnerability

## Deployment

Production runs on Cloudflare Workers, served on the custom domain
`tuner.postiusgroup.com`. This repository is the public copy of the source;
pushing here does not deploy. `workers_dev` is disabled so the site is not also published on
a `*.workers.dev` hostname, which would compete with the real domain in search.

Deploying by hand:

```bash
npm run deploy
```

The Worker needs no secrets, environment variables, or bindings. Everything the
app does happens in the browser.

## Privacy

- Microphone audio is analyzed on-device and never transmitted or stored.
- The app's own code loads no analytics, cookies, or ad trackers.
- The live website is served through Cloudflare, which adds its Web Analytics
  script to count page visits and measure loading speed. It receives no audio.
- The only data persisted is four interface preferences in `localStorage`:
  language, theme, guitar type, and tuning.
- The feedback form composes a GitHub issue in the browser and opens it in a new
  tab; the reporter publishes it themselves. StringSense holds no GitHub
  credential and submits nothing on anyone's behalf.

## License

[MIT](LICENSE) © Postius Group
