/**
 * Canonical, public constants for the StringSense deployment.
 *
 * Everything here is intentionally non-secret and safe to ship to the browser.
 * Runtime secrets, if any are ever needed, belong in Cloudflare Worker secrets
 * and must never be added to this file.
 */

/** Production origin. Used for canonical URLs, sitemap entries and robots.txt. */
export const SITE_URL = "https://tuner.postiusgroup.com";

/** Human-readable product name, used in metadata and structured data. */
export const SITE_NAME = "StringSense";

/**
 * Public repository that collects user suggestions and bug reports.
 * Reports are opened by the user from their own GitHub account; StringSense
 * never posts on their behalf and stores no GitHub credential.
 */
export const FEEDBACK_REPO_URL =
  "https://github.com/nilpost/stringsense-feedback";

/** Browsable list of submitted reports. */
export const FEEDBACK_ISSUES_URL = `${FEEDBACK_REPO_URL}/issues`;

/** Prefilled "new issue" endpoint used by the in-app feedback form. */
export const FEEDBACK_NEW_ISSUE_URL = `${FEEDBACK_ISSUES_URL}/new`;
