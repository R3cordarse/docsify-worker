import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const docsifyDist = resolve(root, 'node_modules/docsify/dist');
const copyCodeDist = resolve(root, 'node_modules/docsify-copy-code/dist');
const dest = resolve(root, 'public/vendor/docsify');

rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });

const files = [
  [resolve(docsifyDist, 'docsify.min.js'), 'docsify.min.js'],
  [resolve(docsifyDist, 'plugins/search.min.js'), 'search.min.js'],
  [resolve(docsifyDist, 'themes/core.min.css'), 'core.min.css'],
  [resolve(docsifyDist, 'themes/addons/core-dark.min.css'), 'core-dark.min.css'],
  [resolve(docsifyDist, 'themes/addons/vue.min.css'), 'vue.min.css'],
  [resolve(copyCodeDist, 'docsify-copy-code.min.js'), 'copy-code.min.js'],
];

for (const [from, to] of files) {
  cpSync(from, resolve(dest, to));
  console.log(`copied ${to}`);
}
