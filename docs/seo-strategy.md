# StringSense SEO and AI-search strategy

Updated: 2026-08-13

## Objective

Make StringSense easy to discover for intent-led searches such as “free online guitar tuner,” “tune an electric guitar with a microphone,” and their Spanish and Japanese equivalents. The same foundation also helps answer engines understand and cite the app accurately.

## Research conclusions

1. **Public crawlability is the prerequisite.** Google requires pages to be public, crawlable, indexable, and eligible to show a snippet before they can appear in ordinary or AI-powered Search. A login wall prevents indexing.
2. **Standard SEO still drives AI visibility.** Google says its AI search experiences use the same Search infrastructure and do not require special AI files, schema, or “GEO” markup.
3. **Every language needs a stable URL.** Google recommends different URLs for localized versions plus `hreflang` links. A client-only language switch is not enough for reliable discovery.
4. **Answer engines have separate crawlers.** OpenAI uses `OAI-SearchBot` for ChatGPT search, Anthropic uses `Claude-SearchBot`, and Perplexity uses `PerplexityBot`. Training crawlers are separate and do not need access for search visibility.
5. **Useful content beats keyword repetition.** Clear, original answers about tuning notes, instrument compatibility, microphone use, and privacy improve relevance for people and give research tools factual passages to cite.

## Implemented in this release

- Crawlable English, Spanish, and Japanese routes: `/en`, `/es`, `/ja`
- Localized titles, descriptions, canonical URLs, Open Graph data, and language alternates
- XML sitemap with language alternates
- `robots.txt` that allows Google and AI-search crawlers while disallowing OpenAI and Anthropic model-training crawlers
- `SoftwareApplication` and `WebSite` JSON-LD with truthful pricing, language, platform, feature, and privacy details
- A visible multilingual guitar-tuning FAQ written for beginners
- Semantic language markers and crawlable language links
- A concise `llms.txt` as a supplementary machine-readable summary; it is not treated as a Google ranking signal

## Recommended next actions

### Required for indexing

1. Make the production site public. Until this happens, the rest of the SEO work cannot produce search visibility.
2. Add `https://tuner.postiusgroup.com` to Google Search Console using a DNS TXT verification record.
3. Submit `https://tuner.postiusgroup.com/sitemap.xml` in Search Console and request indexing for `/en`, `/es`, and `/ja`.
4. Confirm that the production `robots.txt`, sitemap, page HTML, and structured data return HTTP 200 without authentication.

### Highest-value content growth

1. Publish focused guides with their own localized URLs: standard tuning, Drop D, half-step down, electric guitar tuning, classical guitar tuning, and troubleshooting when no pitch is detected.
2. Add short original diagrams or photos that explain peg direction, string order, and microphone placement. Use descriptive file names and alt text.
3. Build legitimate links from Postius Group properties, music teachers, beginner-guitar resources, and relevant product directories. Avoid paid link schemes.
4. Add product analytics and Search Console reporting so improvements are based on impressions, queries, click-through rate, and successful microphone starts—not rankings alone.

### Technical monitoring

- Review Search Console indexing and performance monthly.
- Recheck Core Web Vitals after major visual or audio changes.
- Keep page titles and visible content aligned; avoid hidden keyword blocks.
- Update `lastModified` values only when pages materially change.
- Revalidate structured data after schema changes. Do not invent ratings or reviews to qualify for a rich result.

## Primary sources

- Google Search Central, succeeding in AI search: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google Search Central, localized versions: https://developers.google.com/search/docs/specialty/international/localized-versions
- Google Search Central, software app structured data: https://developers.google.com/search/docs/appearance/structured-data/software-app
- OpenAI crawler documentation: https://developers.openai.com/api/docs/bots
- Anthropic crawler documentation: https://privacy.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
- Perplexity crawler documentation: https://docs.perplexity.ai/docs/resources/perplexity-crawlers
