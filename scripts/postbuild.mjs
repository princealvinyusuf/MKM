import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const distDir = resolve('dist');
const indexHtml = resolve(distDir, 'index.html');
const notFoundHtml = resolve(distDir, '404.html');

if (existsSync(indexHtml)) {
  // SPA fallback untuk static hosting seperti GitHub Pages
  copyFileSync(indexHtml, notFoundHtml);
  console.log('postbuild: created dist/404.html for SPA fallback');
}
