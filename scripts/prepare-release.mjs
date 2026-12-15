import { readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { isProduction, releaseFiles } from './release-policy.mjs';

const root = resolve('dist/portfolio/browser');
const index = resolve(root, 'index.html');
const production = isProduction();
const result = releaseFiles(await readFile(index, 'utf8'), production);
await writeFile(index, result.html);
await writeFile(resolve(root, 'robots.txt'), result.robots);
await writeFile(resolve(root, '_headers'), result.headers);
const sitemap = resolve(root, 'sitemap.xml');
if (result.sitemap) await writeFile(sitemap, result.sitemap);
else await rm(sitemap, { force: true });
console.log('SEO: ' + (production ? 'production / https://chmoreira.dev' : 'evaluation / noindex'));
