// Builds index.html: inlines vendor/three.min.js and src/game.js into src/template.html.
// Run:  node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const read = (p) => readFileSync(join(root, p), 'utf8');

const safe = (s) => s.replace(/<\/script/gi, '<\\/script');
const html = read('src/template.html')
  .replace('/*__THREE__*/', () => safe(read('vendor/three.min.js')))
  .replace('/*__GAME__*/', () => safe(read('src/game.js')));

writeFileSync(join(root, 'index.html'), html);
console.log('index.html written,', Math.round(html.length / 1024), 'KB');
