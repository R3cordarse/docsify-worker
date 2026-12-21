import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = resolve(root, 'public');

// README.md 是首页，由左上角站点名进入；_sidebar.md 自身不参与扫描。
const excluded = new Set(['README.md', '_sidebar.md']);

const entries = readdirSync(publicDir, { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith('.md') && !excluded.has(entry.name))
  .map((entry) => entry.name)
  .sort((a, b) => a.localeCompare(b));

function getTitle(file) {
  const content = readFileSync(join(publicDir, file), 'utf8');
  const match = content.match(/^#\s+(.+?)\s*$/m);
  const title = match ? match[1] : file.replace(/\.md$/i, '');
  return title.replace(/\[/g, '\\[').replace(/\]/g, '\\]');
}

const lines = [
  '<!-- 此文件由 scripts/generate-sidebar.mjs 自动生成，请勿手动编辑 -->',
  ...entries.map((file) => `- [${getTitle(file)}](${file})`),
];

writeFileSync(join(publicDir, '_sidebar.md'), `${lines.join('\n')}\n`, 'utf8');
console.log(`generated _sidebar.md (${entries.length} entries)`);
