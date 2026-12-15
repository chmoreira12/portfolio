import { readFile, stat } from 'node:fs/promises';
import { resolve, relative, isAbsolute } from 'node:path';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { isProduction, canonical, origin, portrait, releaseFiles } from './release-policy.mjs';

// Verify the actual static output, not only the Angular source.
const root = resolve('dist/portfolio/browser');
const data = JSON.parse(await readFile('src/app/data/portfolio.json', 'utf8'));
const html = await readFile(resolve(root, 'index.html'), 'utf8');
const dom = new JSDOM(html);
const doc = dom.window.document;
const meta = (name) => {
  const nodes = doc.head.querySelectorAll('meta[name="' + name + '"]');
  assert.equal(nodes.length, 1, 'Expected one meta[name="' + name + '"]');
  return nodes[0].content;
};
const og = (name) => {
  const nodes = doc.head.querySelectorAll('meta[property="og:' + name + '"]');
  assert.equal(nodes.length, 1, 'Expected one Open Graph field: ' + name);
  return nodes[0].content;
};

assert.equal(doc.documentElement.lang, 'pt-BR');
assert.equal(doc.title, data.profile.name + ' | Desenvolvedor Full Stack Java e Angular');
assert.ok(meta('description').length >= 70 && meta('description').length <= 170, 'Review description length');
assert.equal(meta('author'), data.profile.name);
assert.equal(doc.head.querySelector('base')?.getAttribute('href'), '/');
const production = isProduction();
assert.equal(meta('robots'), production ? 'index, follow' : 'noindex, nofollow');
assert.equal(og('locale'), 'pt_BR');
assert.equal(og('type'), 'website');
assert.equal(og('title'), doc.title);
assert.equal(og('description'), meta('description'));
assert.equal(meta('twitter:card'), 'summary');
assert.equal(meta('twitter:title'), doc.title);
assert.equal(meta('twitter:description'), meta('description'));
if (production) {
  assert.equal(doc.head.querySelectorAll('link[rel="canonical"]').length, 1);
  assert.equal(doc.head.querySelector('link[rel="canonical"]').getAttribute('href'), canonical);
  assert.equal(og('url'), canonical);
  assert.equal(og('image'), portrait);
  assert.equal(meta('twitter:image'), portrait);
} else {
  assert.equal(doc.head.querySelectorAll('link[rel="canonical"], meta[property="og:url"], meta[property="og:image"]').length, 0);
}
const policy = releaseFiles('<head><meta name="robots" content="noindex, nofollow"></head>', production);
assert.equal(await readFile(resolve(root, 'robots.txt'), 'utf8'), policy.robots);
assert.equal(await readFile(resolve(root, '_headers'), 'utf8'), policy.headers);
if (production) {
  assert.equal(await readFile(resolve(root, 'sitemap.xml'), 'utf8'), policy.sitemap);
} else {
  await assert.rejects(stat(resolve(root, 'sitemap.xml')), { code: 'ENOENT' });
}
const structured = doc.head.querySelectorAll('script[type="application/ld+json"]');
assert.equal(structured.length, 1);
const profile = JSON.parse(structured[0].textContent);
assert.equal(profile['@context'], 'https://schema.org');
assert.equal(profile['@type'], 'ProfilePage');
assert.equal(profile.mainEntity['@type'], 'Person');
assert.equal(profile.mainEntity.name, data.profile.name);
assert.equal(profile.mainEntity.jobTitle, data.profile.role);
assert.equal(profile.mainEntity.description, data.profile.about);
assert.deepEqual(profile.mainEntity.sameAs, [data.contact.linkedin, data.contact.github]);
assert.ok(doc.querySelector('app-root'), 'Angular root missing');

const assets = [...new Set([
  data.profile.portrait,
  ...data.projects.map(p => p.image),
  ...data.skills.flatMap(c => c.skills.map(s => s.icon)),
  data.contact.resume,
  'favicon.svg',
  'images/skills/LICENSE-devicon.txt',
].filter(Boolean))];
async function verifyFile(asset) {
  assert.ok(typeof asset === 'string' && asset && !isAbsolute(asset), 'Invalid local path: ' + asset);
  const path = resolve(root, asset);
  const rel = relative(root, path);
  assert.ok(rel && !rel.startsWith('..') && !isAbsolute(rel), 'Path outside build: ' + asset);
  const info = await stat(path);
  assert.ok(info.isFile() && info.size > 0, 'Missing or empty build artifact: ' + asset);
}
for (const asset of assets) await verifyFile(asset);
assert.ok(data.contact.resume, 'Approved resume must be configured');
assert.equal((await readFile(resolve(root, data.contact.resume))).subarray(0, 5).toString(), '%PDF-');
const bundles = [
  ...Array.from(doc.querySelectorAll('script[src]'), node => node.getAttribute('src')),
  ...Array.from(doc.querySelectorAll('link[rel="stylesheet"]'), node => node.getAttribute('href')),
];
assert.ok(bundles.some(path => path.endsWith('.js')), 'Missing application bundle');
for (const bundle of bundles) {
  assert.ok(!/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(bundle), 'Unexpected external bundle: ' + bundle);
  await verifyFile(bundle.replace(/^\//, ''));
}
dom.window.close();
console.log('OK: metadados, dados estruturados, SEO ' + (production ? 'de produção' : 'de avaliação (noindex)') + ', PDF, ' + assets.length + ' recursos locais e ' + bundles.length + ' bundles referenciados no build estático.');
