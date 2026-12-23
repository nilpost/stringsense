# Improvement backlog

Findings from the repository review, ranked by value against effort. Items are
grouped by priority, not by area.

Accepted user reports from the
[public feedback inbox](https://github.com/nilpost/stringsense-feedback/issues)
should be folded into this list; see [feedback-workflow.md](feedback-workflow.md).

---

## P1 — correctness and user-visible quality

### 1. Note names are not translated

**Problem.** The Spanish FAQ says standard tuning is "Mi2, La2, Re3, Sol3, Si3,
Mi4", but the tuner readout above it shows `E`, `A`, `D`, `G`, `B`, `E`. Spanish
and Japanese beginners — the exact audience this app targets — are shown one
naming system in the copy and a different one in the interface.

**Fix.** Add a note-name map per locale (`Do/Re/Mi` solfège for Spanish, and a
decision for Japanese, which commonly uses both letter names and `ハニホ`). Render
through it in `NoteReadout` and `StringGrid`. Keep `lib/guitar.ts` on letter
names internally and translate only at the edge.

**Effort.** Half a day, including deciding the Japanese convention with a native
speaker.

### 2. Dark mode flashes light before hydration

**Problem.** `app/globals.css` defines the full dark palette twice: once under
`:root[data-theme="dark"]` (about 50 rules) and once under
`@media (prefers-color-scheme: dark)` for `:root:not([data-theme])` (about 8).
`data-theme` is only set by a `useEffect`, so between first paint and hydration
a system-dark visitor sees a page where the colour variables are dark but most
component overrides are missing.

**Fix.** Emit a small blocking script in `<head>` that reads the stored theme and
sets `data-theme` before first paint — the standard no-flash pattern — then
delete the duplicated media-query block. Removes a class of drift where the two
palettes disagree.

**Effort.** Two hours.

### 3. The guitar-type toggle does nothing

**Problem.** Choosing "Electric" changes one tip line and nothing else. The
detector uses identical settings for a classical guitar picked up acoustically
and an electric guitar heard through an amp, even though their signals differ
substantially in harmonic content and noise floor.

**Fix.** Either make the setting real — per-instrument silence gate and
correlation threshold, tuned against recordings of each — or reframe it in the
UI as a tips selector so it stops implying a change it does not make. Decide
which before building.

**Effort.** One day for the real version, one hour for the honest relabel.

### 4. Reference tone leaks audio contexts

**Problem.** `playReferenceTone` creates a fresh `AudioContext` on every press
and closes it in `onended`. Safari caps concurrent contexts at around six;
pressing the button repeatedly can exhaust the pool and silence playback until
the page reloads.

**Fix.** Create one lazily-initialised context, reuse it, and stop the previous
oscillator when a new note starts.

**Effort.** Two hours.

---

## P2 — performance and platform

### 5. Move pitch detection off the main thread

**Problem.** `detectPitch` runs about 2.4 million multiply-accumulates per
animation frame (4096 samples × ~600 lags) on the main thread. It is fine on a
laptop and acceptable on a recent phone, but it competes with rendering and will
drop frames on low-end Android.

**Fix.** Move the loop into an `AudioWorkletProcessor` and post frequencies back
to the main thread. The detector is already pure and dependency-free, so it can
move as-is. Optionally halve the work by decimating the buffer before
correlating — guitar fundamentals sit below 430 Hz, so a much lower sample rate
suffices.

**Effort.** One to two days, including device testing.

### 6. Tailwind is bundled but unused

**Problem.** `app/globals.css` starts with `@import "tailwindcss"`, but no
Tailwind utility class appears anywhere in the components — all styling is
hand-written CSS. The build ships a 30 KB stylesheet, most of which is Tailwind
preflight.

**Fix.** Remove the import and the `tailwindcss` / `@tailwindcss/postcss`
dependencies, then re-add the handful of preflight resets the design actually
relies on (`box-sizing`, margin reset, form-control inheritance — several are
already written explicitly at the top of the file). Compare screenshots in both
themes before and after.

**Effort.** Half a day, mostly visual verification.

### 7. Work offline

**Problem.** A tuner is one of the few web apps genuinely useful without a
network — in a rehearsal room, a basement, or on a plane. Today a lost
connection means a blank page.

**Fix.** Add a service worker that caches the shell and fonts, plus a web app
manifest so it installs to the home screen. No new runtime data is involved, so
the cache strategy is trivial.

**Effort.** One day.

### 8. Re-acquire the screen wake lock

**Problem.** The wake lock is requested once when listening starts. Browsers
release it automatically when the tab is hidden and do not restore it, so the
screen sleeps mid-tune after a notification or an app switch.

**Fix.** Re-request on `visibilitychange` while the microphone is running.

**Effort.** One hour.

---

## P3 — accessibility and correctness details

### 9. Trap focus inside the feedback dialog

The dialog now takes focus on open and restores it on close, but `Tab` still
walks out to the page behind it. Add a focus trap, or migrate to the native
`<dialog>` element and `showModal()`, which provides trapping and inertness for
free.

**Effort.** Two to three hours.

### 10. Give the meter real semantics

The meter is a `<div>` with an `aria-label` that restates the cent value. A
screen-reader user gets a number but no sense of range or direction. Consider
`role="meter"` with `aria-valuenow`, `aria-valuemin`, and `aria-valuemax`, and
verify the announcement cadence is not overwhelming while a string rings.

**Effort.** Half a day including screen-reader testing.

### 11. Give each language its own `<html lang>`

The root layout renders `<html lang="en">` for every route; the correct language
is set on a wrapper element server-side and on `<html>` after hydration. This is
sound for assistive technology and Google ignores the attribute for language
detection, but it is still not quite right.

**Fix.** Restructure the routes as `app/[locale]/` with a locale-aware root
layout. Deferred because it is a routing change against a beta framework for a
small correctness gain.

**Effort.** Half a day, plus regression testing on all routes.

---

## P4 — engineering process

### 12. Test the modules that need an import alias

`lib/feedback.ts` and `lib/preferences.ts` have real branching logic — issue-body
truncation, prototype-key rejection in stored preferences — but they import
through the `@/` alias, which Node's built-in TypeScript stripping cannot
resolve. They are currently untested.

**Fix.** Add Vitest, which already understands the Vite config and its aliases,
and move the unit tests onto it. Keeps one resolution story for source and tests.

**Effort.** Half a day.

### 13. Stop committing `worker-configuration.d.ts`

The file is 508 KB of generated Cloudflare type definitions — by a wide margin
the largest source file in the repository, and noise in every diff that touches
it.

**Fix.** Generate it with `wrangler types` in a `postinstall` step and in CI,
then gitignore it. Confirm editors still resolve types on a clean clone before
committing to this.

**Effort.** Two hours.

### 14. Clear the dev-dependency audit and keep it clear

`npm audit` reports 17 advisories (15 high) as of 2026-08-14. Every one is in a
**development** dependency — `vite`, `wrangler`, `vinext`,
`@cloudflare/vite-plugin` and their transitive packages. The only runtime
dependencies are `react` and `react-dom`, both clean, and the deployed Worker
ships no third-party code, so production is unaffected.

They are still worth clearing: several are dev-server path-traversal and
memory-disclosure issues that matter on a contributor's machine.

**Fix.** Bump `vite` and `@cloudflare/vite-plugin` to current majors, which
`npm audit fix --force` flags as breaking, and re-run the full suite. Then add
Dependabot or Renovate so this does not accumulate again.

**Effort.** Half a day, more if the vinext beta pins an older Vite.

### 15. Add visual regression coverage

The rendered-HTML tests assert that copy and metadata are present, but nothing
protects the layout. The tuner card, meter, and dark theme are the product;
they can break silently.

**Fix.** Playwright screenshots of `/en`, `/es`, `/ja` in light and dark at two
viewport widths, compared on pull requests.

**Effort.** One day.

---

## P5 — growth

### 16. Publish per-tuning guides

`docs/seo-strategy.md` recommends focused, individually-addressable pages for
standard tuning, Drop D, half-step down, electric, classical, and "no pitch
detected" troubleshooting — each localized. This is the largest identified
source of qualified search traffic and depends on nothing else shipping first.

### 17. Add product analytics and Search Console

Only page visits and loading speed are measured today, through Cloudflare Web
Analytics, so changes to the tuner itself are unfalsifiable.
Verify the domain in Google Search Console, submit the sitemap, and add
privacy-respecting analytics for one funnel: page view → microphone permission
granted → first string tuned. Update the README and FAQ privacy sections if
anything is collected.

### 18. Add original tuning diagrams

Small illustrations of peg direction, string order, and microphone placement,
with descriptive filenames and alt text. Helps beginners more than any copy
change, and gives image search something to index.
