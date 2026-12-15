import test from 'node:test';
import assert from 'node:assert/strict';
import { isProduction, releaseFiles, canonical, portrait } from './release-policy.mjs';

const fixture = '<html><head><meta name="robots" content="noindex, nofollow"></head><body></body></html>';

test('only main in Workers Builds enables production SEO', () => {
  assert.equal(isProduction({ WORKERS_CI: '1', WORKERS_CI_BRANCH: 'main' }), true);
  for (const env of [{}, { WORKERS_CI_BRANCH: 'main' }, { WORKERS_CI: '1' }, { WORKERS_CI: '1', WORKERS_CI_BRANCH: 'develop' }, { WORKERS_CI: '1', WORKERS_CI_BRANCH: 'feature/main' }]) {
    assert.equal(isProduction(env), false);
  }
});

test('preview and local builds stay non-indexable, without canonical or sitemap', () => {
  const result = releaseFiles(fixture, false);
  assert.equal(result.html, fixture);
  assert.match(result.headers, /X-Robots-Tag: noindex, nofollow/);
  assert.equal(result.sitemap, null);
  assert.ok(!result.robots.includes('Sitemap:'));
  assert.ok(result.robots.includes('Disallow:\n'));
});

test('production exposes canonical, social image and sitemap while excluding PDF and workers.dev', () => {
  const result = releaseFiles(fixture, true);
  assert.match(result.html, /content="index, follow"/);
  assert.ok(!result.html.includes('noindex'));
  assert.ok(result.html.includes('rel="canonical" href="' + canonical + '"'));
  assert.ok(result.html.includes('property="og:url" content="' + canonical + '"'));
  assert.ok(result.html.includes('property="og:image" content="' + portrait + '"'));
  assert.ok(result.sitemap.includes('<loc>' + canonical + '</loc>'));
  assert.ok(result.robots.includes('Sitemap: https://chmoreira.dev/sitemap.xml'));
  assert.ok(result.headers.includes('/curriculo.pdf\n  X-Robots-Tag: noindex'));
  assert.ok(result.headers.includes('https://:version.:subdomain.workers.dev/*\n  X-Robots-Tag: noindex'));
  assert.ok(!result.headers.startsWith('/*'));
});

test('unexpected source metadata fails the build instead of enabling accidental indexing', () => {
  assert.throws(() => releaseFiles('<html><head></head></html>', true));
  assert.throws(() => releaseFiles(fixture.replace('</head>', '<link rel="canonical" href="https://example.com/"></head>'), false));
});
