import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * Crawler policy.
 *
 * Search crawlers — including the answer-engine crawlers that power ChatGPT
 * search, Perplexity and Claude — are allowed so the tuner can be found and
 * cited. The separate model-*training* crawlers are disallowed; blocking them
 * does not affect search visibility. See `docs/seo-strategy.md`.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },

      // Answer-engine search crawlers.
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Claude-SearchBot", allow: "/" },

      // Model-training crawlers.
      { userAgent: "GPTBot", disallow: "/" },
      { userAgent: "ClaudeBot", disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
