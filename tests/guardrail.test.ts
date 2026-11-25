import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { GAMES, SKATERS, SKATER_IMAGES, VIDEOS } from '../src/data';

const ROOT = path.resolve(import.meta.dirname, '..');

test('index.html contains valid SEO, OpenGraph, Twitter, and JSON-LD @graph metadata', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1\.0"/);
  assert.match(html, /property="og:image" content="https:\/\/skate-archive-heaven\.nealfrazier\.tech\/og-image\.png"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.match(html, /name="twitter:site" content="@1nc0gn30"/);
  assert.match(html, /name="twitter:creator" content="@1nc0gn30"/);

  const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(jsonLdMatch, 'Expected JSON-LD script tag in index.html');
  const graph = JSON.parse(jsonLdMatch[1])['@graph'];
  assert.ok(Array.isArray(graph));
  const types = graph.map((node: { '@type': string }) => node['@type']);
  assert.ok(types.includes('WebApplication'));
  assert.ok(types.includes('CollectionPage'));
  assert.ok(types.includes('FAQPage'));
});

test('robots.txt, sitemap.xml, and netlify.toml meet production guardrails', () => {
  const robots = fs.readFileSync(path.join(ROOT, 'public/robots.txt'), 'utf8');
  for (const bot of ['User-agent: *', 'Googlebot', 'GPTBot', 'ClaudeBot', 'PerplexityBot', 'Applebot']) {
    assert.ok(robots.includes(bot), `robots.txt missing ${bot}`);
  }
  assert.match(robots, /Crawl-delay:\s*0/);
  assert.match(robots, /Sitemap:\s*https:\/\/skate-archive-heaven\.nealfrazier\.tech\/sitemap\.xml/);

  const sitemap = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf8');
  assert.match(sitemap, /<loc>https:\/\/skate-archive-heaven\.nealfrazier\.tech\/<\/loc>/);
  assert.match(sitemap, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);

  const netlify = fs.readFileSync(path.join(ROOT, 'netlify.toml'), 'utf8');
  assert.match(netlify, /publish\s*=\s*"dist"/);
  assert.match(netlify, /X-Frame-Options\s*=\s*"SAMEORIGIN"/);
  assert.match(netlify, /X-Content-Type-Options\s*=\s*"nosniff"/);
  assert.match(netlify, /Referrer-Policy\s*=\s*"strict-origin-when-cross-origin"/);
  assert.match(netlify, /from\s*=\s*"\/\*"/);
  assert.match(netlify, /to\s*=\s*"\/index\.html"/);
});

test('100% of referenced local skater, game, and og-image assets exist on disk', () => {
  const ogBuffer = fs.readFileSync(path.join(ROOT, 'public/og-image.png'));
  assert.equal(ogBuffer.readUInt32BE(16), 1200, 'og-image.png width must be 1200');
  assert.equal(ogBuffer.readUInt32BE(20), 630, 'og-image.png height must be 630');

  for (const skater of SKATERS) {
    const imgPath = SKATER_IMAGES[skater.id];
    assert.ok(imgPath, `Missing image mapping for skater ${skater.id}`);
    assert.ok(
      fs.existsSync(path.join(ROOT, 'public', imgPath)),
      `Missing skater asset on disk: ${imgPath}`
    );
  }

  for (const game of GAMES) {
    assert.ok(game.logo, `Missing logo for game ${game.id}`);
    assert.ok(
      fs.existsSync(path.join(ROOT, 'public', game.logo)),
      `Missing game asset on disk: ${game.logo}`
    );
  }
});

test('zero placeholder 0-0-0-0 video URLs, zero paywalls/DePay, and required support links present', () => {
  for (const video of VIDEOS) {
    assert.ok(!video.link.includes('0-0-0-0'), `Placeholder URL found in video ${video.title}`);
    assert.ok(video.link.startsWith('https://'), `Video link must use HTTPS: ${video.title}`);
  }

  const appSource = fs.readFileSync(path.join(ROOT, 'src/App.tsx'), 'utf8');
  assert.ok(!/depay/i.test(appSource), 'App.tsx must not reference DePay');
  assert.ok(!/alt=""/.test(appSource), 'App.tsx must not contain empty alt="" attributes');
  assert.ok(appSource.includes('https://buy.stripe.com/3cIfZg27PdKo2D64Ocfw40X'));
  assert.ok(appSource.includes('GG2eQbVh8ut1BK6j1A2tz7pSySdLpD38BgyEhGcxdXoK'));
  assert.ok(appSource.includes('Neal Frazier Tech (@1nc0gn30)'));
});
