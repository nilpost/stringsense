# Feedback and improvement backlog

StringSense collects public suggestions and bug reports in the separate [nilpost/stringsense-feedback](https://github.com/nilpost/stringsense-feedback) repository, so reporting a problem never requires access to the application source.

Accepted reports are folded into [the improvement backlog](backlog.md).

## Submission flow

1. A user opens **Suggestions & bugs** in StringSense.
2. They choose a suggestion or bug, write a title and details, and review the public-data notice.
3. StringSense opens a prefilled GitHub issue containing the report and non-sensitive app context.
4. The user reviews the issue and publishes it from their GitHub account.

No GitHub credential is stored in the browser or in the StringSense deployment. Reports are not sent silently; the user sees exactly what will become public.

## Triage labels

- `suggestion` or `bug`: report type
- `from-app`: prepared by the StringSense form
- `accessibility` and `translation`: specialist review areas
- `needs-info`: reporter clarification is needed
- `accepted`: approved for product work
- `backlog`: accepted and waiting to be scheduled
- `priority-high`: significant user impact or a serious regression

## Triage workflow

When reviewing the inbox, inspect open issues in `nilpost/stringsense-feedback` and:

1. Summarize duplicates and link related reports.
2. Separate reproducible bugs from ideas and support questions.
3. Flag security, privacy, microphone-permission, accessibility, and translation risks.
4. Recommend `needs-info`, `accepted`, `backlog`, or `priority-high` with a short reason.
5. Move accepted work into [docs/backlog.md](backlog.md), sized and placed against the existing priorities.
6. Link the shipped change back to the public report and close it with a plain-language outcome.

Do not copy user email addresses, recordings, device identifiers, or other private information into either repository.
