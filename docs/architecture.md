# Architecture

StringSense is a single-page tuner rendered on the server and deployed as one
Cloudflare Worker. There is no backend, no database, and no API: the only
runtime input is the microphone, and it never leaves the browser.

## Stack

| Concern | Choice | Why |
| --- | --- | --- |
| Framework | vinext (Next.js app-router conventions on Vite) | Server-rendered HTML for crawlers, React for the live tuner |
| Runtime | Cloudflare Workers | Static-fast delivery on a custom domain, no server to operate |
| Styling | Hand-written CSS in `app/globals.css` | The design is one bespoke page; a utility framework earns nothing here |
| Audio | Web Audio API | Available in every target browser without a dependency |
| Tests | `node --test` | No test framework to keep current |

## Layer map

```mermaid
flowchart TD
    subgraph routes["app/ — routes"]
        Layout["layout.tsx<br/>document, fonts, JSON-LD"]
        Pages["page.tsx · en/ · es/ · ja/"]
        Meta["robots.ts · sitemap.ts"]
    end

    subgraph ui["components/ — presentation"]
        Shell["string-sense.tsx<br/>preferences + microphone"]
        Tuner["tuner/<br/>controls · readout · meter · strings"]
        Sections["header · footer · guide · faq · feedback"]
    end

    subgraph logic["lib/ — framework-free logic"]
        Detect["pitch-detection.ts"]
        Guitar["guitar.ts<br/>tunings + cents"]
        Hooks["use-pitch-detector.ts<br/>use-tuner-state.ts"]
        Support["audio · preferences · feedback · metadata · site"]
    end

    Copy["i18n/ — en · es · ja"]

    Pages --> Shell
    Layout --> Support
    Meta --> Support
    Shell --> Tuner
    Shell --> Sections
    Shell --> Hooks
    Hooks --> Detect
    Hooks --> Guitar
    Tuner --> Guitar
    ui --> Copy
```

Dependencies point one way: routes depend on components, components depend on
`lib/` and `i18n/`, and `lib/` depends on nothing but the browser platform.
Nothing in `lib/` imports a React component, so every piece of tuning logic can
be tested without rendering anything.

## Signal path

```mermaid
sequenceDiagram
    participant User
    participant Hook as usePitchDetector
    participant Audio as AnalyserNode
    participant Detect as detectPitch
    participant State as useTunerState
    participant UI as TunerPanel

    User->>Hook: "Use my microphone"
    Hook->>Audio: getUserMedia, DSP disabled
    loop every animation frame
        Audio-->>Hook: 4096 samples
        Hook->>Detect: buffer + sampleRate
        Detect-->>Hook: frequency or null
        Hook->>Hook: median of last 5 readings
    end
    Hook-->>State: frequency
    State->>State: nearest string, distance in cents
    State-->>UI: tighten · loosen · in tune
    UI-->>User: meter, note, instruction
```

### Why the detector looks the way it does

Autocorrelation was chosen over an FFT because a guitar's fundamental is often
quieter than its harmonics, which makes spectral peak-picking unreliable at
exactly the low frequencies that matter most (the low E string is 82 Hz).

Two details are load-bearing:

- **First peak, not strongest peak.** A periodic signal correlates with itself
  at its period *and* at every multiple of that period. Taking the strongest
  correlation therefore reports a subharmonic — a B string reads as a low E.
  `chooseLag` instead takes the first peak within 10% of the strongest, which is
  the shortest period that explains the signal, i.e. the fundamental.
- **Parabolic interpolation.** Lag is quantised to whole samples. At 330 Hz and
  48 kHz that is roughly 7 cents per sample, which is visible on the meter, so
  the peak is refined against its two neighbours.

The loop is O(buffer × lags) on the main thread — around 2.4 million
multiply-accumulates per frame. It is comfortable on a laptop and acceptable on
a modern phone, but it is the first thing to move into an `AudioWorklet` if
low-end devices struggle. See the backlog.

## Internationalization

Each language has a real URL (`/en`, `/es`, `/ja`) rendered on the server, so
crawlers see fully translated HTML without running JavaScript. `/` renders
English and then adopts a saved or browser-preferred language after hydration.

`i18n/copy.ts` defines a `Copy` type that every locale file must satisfy in
full, so adding a string is a compile error until all three languages have a
translation.

## What is deliberately absent

- **No database.** The repository previously carried Drizzle and Cloudflare D1
  scaffolding from the project template. Nothing used it, so it was removed.
- **No authentication.** A ChatGPT sign-in helper shipped with the same
  template and was never referenced; it was removed too.
- **No product analytics.** The code measures nothing. Cloudflare adds its Web
  Analytics script to the live website, which reports page visits and loading
  speed only. Product analytics is a backlog item, and would need a privacy
  note in the README and the FAQ.
- **No state manager.** Preferences live in `useState` in one shell component
  and are persisted through `lib/preferences.ts`.
