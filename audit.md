# Security policy

## Supported versions

Only the latest deployed/default-branch version is supported with security and privacy updates. Older deployments and unmaintained forks are unsupported.

## Reporting a vulnerability

Report vulnerabilities privately through the repository's GitHub Security Advisory **Report a vulnerability** flow or a private maintainer contact. Do not disclose vulnerabilities, microphone-derived data, credentials, or proofs of concept through public GitHub issues.

Include affected versions, reproduction steps, impact, and suggested mitigation. Do not access data that is not your own or disrupt service. Maintainers should validate reports against source, rotate affected credentials, and coordinate disclosure after remediation.

Security expectations include processing microphone samples only in memory on-device, stopping tracks promptly, never uploading or retaining audio, storing only validated non-sensitive preferences, escaping structured data, no third-party analytics without consent, least-privilege Cloudflare bindings, pinned dependencies, and strong deployment security headers.

# Security & Privacy Remediation Backlog

The standard scan found no validated vulnerabilities or privacy issues in the reviewed current-tree scope. Microphone samples remain inside the Web Audio graph and are discarded frame-by-frame, tracks and contexts are closed on stop/unmount, persisted values are allowlist-validated interface preferences, and the only raw HTML sink serializes a compile-time constant with `<` escaped.
