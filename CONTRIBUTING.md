# Contributing to StringSense

Thanks for taking an interest. StringSense is a small, deliberately simple
project: a tuner that works, explains itself in three languages, and keeps
microphone audio on the device.

## Reporting bugs and suggesting features

Reports go to the public feedback inbox, not to this repository:

**[nilpost/stringsense-feedback](https://github.com/nilpost/stringsense-feedback/issues)**

The easiest route is the **Suggestions & bugs** button in the app — it prepares
an issue with the language, guitar mode, tuning, page, and browser already
filled in, and shows you the exact text before you publish it.

Please do not include email addresses, recordings, or anything else private;
these issues are public. How reports are triaged is documented in
[docs/feedback-workflow.md](docs/feedback-workflow.md).

## Setting up

Node.js `>=22.13.0` is required.

```bash
npm install
npm run dev
```

Testing the tuner needs a real guitar or a tone generator, and a browser that
grants microphone permission on `localhost`.

## Before opening a pull request

```bash
npm run lint
npm run typecheck
npm test
```

All three must pass; CI runs the same three on every pull request.

## Where code goes

The dependency direction is one-way — `app/` → `components/` → `lib/` and
`i18n/` — and keeping it that way is what makes the tuning logic testable.

| Change | Where it belongs |
| --- | --- |
| Tuning maths, pitch detection, audio | `lib/` — no React, no DOM beyond Web Audio |
| Anything a user reads | `i18n/`, in all three languages |
| Markup and styling | `components/` and `app/globals.css` |
| Routes and metadata | `app/` — keep these thin |

A few conventions worth knowing:

- **New copy means three translations.** `i18n/copy.ts` defines the `Copy` type
  that every locale implements, so a missing translation fails the type check
  rather than silently rendering English.
- **Validate anything read from storage.** `lib/preferences.ts` type-guards
  every value; a stale or hand-edited entry must never widen a type at runtime.
- **Logic in `lib/` gets a unit test.** They run in under a second with
  `npm run test:unit` and need no browser.
- **Comments explain why, not what.** The non-obvious parts of the detector are
  already commented; match that level.

## Testing

- `npm run test:unit` — pure logic, run directly through Node's TypeScript
  stripping. Import with an explicit `.ts` extension and avoid the `@/` alias,
  which Node cannot resolve.
- `npm run test:e2e` — builds the Worker and asserts against the rendered HTML:
  translated copy, canonical and hreflang tags, structured data, robots, and the
  sitemap.

## Accessibility

The audience is beginners, many on phones, some using assistive technology.
Keep interactive elements as real buttons and links, keep labels translated, and
run through the tuner with a keyboard before submitting. `npm run lint`
includes `jsx-a11y` but it only catches the obvious cases.

## Licensing

Contributions are accepted under the [MIT License](LICENSE).
