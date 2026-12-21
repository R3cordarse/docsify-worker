import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = resolve(root, 'node_modules/docsify/dist');
const dest = resolve(root, 'public/vendor/docsify');

rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });

const files = [
  ['docsify.min.js', 'docsify.min.js'],
  ['plugins/search.min.js', 'search.min.js'],
  ['themes/core.min.css', 'core.min.css'],
  ['themes/addons/core-dark.min.css', 'core-dark.min.css'],
  ['themes/addons/vue.min.css', 'vue.min.css'],
];

for (const [from, to] of files) {
  cpSync(resolve(src, from), resolve(dest, to));
  console.log(`copied ${from} -> ${to}`);
}
