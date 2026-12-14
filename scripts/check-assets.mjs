import { readFile, stat } from 'node:fs/promises';
import { resolve, relative, isAbsolute } from 'node:path';

const root = resolve('public');
const data = JSON.parse(await readFile('src/app/data/portfolio.json', 'utf8'));
const assets = [...new Set([
  data.profile.portrait,
  ...data.projects.map(project => project.image),
  ...data.skills.flatMap(category => category.skills.map(skill => skill.icon)),
  ...(data.contact.resume ? [data.contact.resume] : []),
  'favicon.svg',
  'images/skills/LICENSE-devicon.txt',
])];

for (const asset of assets) {
  if (typeof asset !== 'string' || !asset || isAbsolute(asset)) {
    throw new Error('Caminho de asset inválido: ' + asset);
  }
  const path = resolve(root, asset);
  if (relative(root, path).startsWith('..')) {
    throw new Error('Asset fora de public/: ' + asset);
  }
  const info = await stat(path);
  if (!info.isFile() || info.size === 0) {
    throw new Error('Asset ausente ou vazio: ' + asset);
  }
  console.log('OK', asset, '(' + info.size + ' bytes)');
}

console.log(assets.length + ' assets locais conferidos.');
