/**
 * End-to-end checks against the built Cloudflare Worker.
 *
 * These render the real production bundle, so they catch the things that only
 * break in the server pipeline: missing server-rendered copy, wrong canonical
 * or hreflang tags, and unregistered metadata routes. Run `npm run build`
 * first, or use `npm test`, which builds for you.
 */

import assert from "node:assert/strict";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { unstable_startWorker } from "wrangler";

// The bundle imports `cloudflare:` modules, which plain Node cannot load, so it
// runs in workerd, the same runtime production uses.
const worker = await unstable_startWorker({
  config: fileURLToPath(new URL("../dist/server/wrangler.json", import.meta.url)),
  dev: {
    server: { hostname: "127.0.0.1", port: 0 },
    inspector: false,
    watch: false,
    logLevel: "error",
  },
});

test.after(() => worker.dispose());

async function render(pathname) {
  return worker.fetch(`http://localhost${pathname}`, {
    headers: { accept: "text/html" },
    redirect: "manual",
  });
}

const LOCALE_CASES = [
  {
    path: "/en",
    title: /Free Online Guitar Tuner/,
    copy: /Everything you need for a clean first tune/,
    feedback: /Suggestions &amp; bugs/,
  },
  {
    path: "/es",
    title: /Afinador de guitarra online gratis/,
    copy: /Todo lo necesario para una primera afinación limpia/,
    feedback: /Sugerencias y errores/,
  },
  {
    path: "/ja",
    title: /無料オンラインギターチューナー/,
    copy: /初めてでも、きれいに合わせるための基本/,
    feedback: /ご意見・不具合報告/,
  },
];

test("server-renders localized, indexable language pages", async () => {
  for (const { path, title, copy, feedback } of LOCALE_CASES) {
    const response = await render(path);
    assert.equal(response.status, 200);

    const html = await response.text();
    assert.match(html, title);
    assert.match(html, copy);
    assert.match(html, feedback);
    assert.match(html, /rel="canonical"/);
    assert.match(html, /hrefLang="en"/);
    assert.match(html, /hrefLang="es"/);
    assert.match(html, /hrefLang="ja"/);
    assert.match(html, /SoftwareApplication/);
    assert.match(html, /MusicApplication/);
  }
});

test("declares the page language in the server-rendered markup", async () => {
  for (const { path } of LOCALE_CASES) {
    const locale = path.slice(1);
    const html = await (await render(path)).text();

    assert.match(
      html,
      new RegExp(`<div lang="${locale}"`),
      `${path} should mark its content as ${locale} before hydration`,
    );
  }
});

test("uses landmark elements around the page content", async () => {
  const html = await (await render("/en")).text();

  assert.match(html, /<header class="topbar"/);
  assert.match(html, /<main>/);
  assert.match(html, /<footer>/);
});

test("publishes crawler controls for search and training choices", async () => {
  const response = await render("/robots.txt");
  assert.equal(response.status, 200);

  const robots = await response.text();
  assert.match(robots, /User-Agent: OAI-SearchBot\s+Allow: \//);
  assert.match(robots, /User-Agent: PerplexityBot\s+Allow: \//);
  assert.match(robots, /User-Agent: Claude-SearchBot\s+Allow: \//);
  assert.match(robots, /User-Agent: GPTBot\s+Disallow: \//);
  assert.match(robots, /Sitemap: https:\/\/tuner\.postiusgroup\.com\/sitemap\.xml/);
});

test("publishes a multilingual sitemap", async () => {
  const response = await render("/sitemap.xml");
  assert.equal(response.status, 200);

  const sitemap = await response.text();
  assert.match(sitemap, /https:\/\/tuner\.postiusgroup\.com\/en/);
  assert.match(sitemap, /https:\/\/tuner\.postiusgroup\.com\/es/);
  assert.match(sitemap, /https:\/\/tuner\.postiusgroup\.com\/ja/);
  assert.match(sitemap, /hreflang="x-default"/);
});
