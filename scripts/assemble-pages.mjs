// Combines the four built apps into one static site for GitHub Pages:
//   _site/            ← dashboard
//   _site/ivory/      ← Ivory & Gold
//   _site/royal/      ← Royal Burgundy
//   _site/editorial/  ← The Editorial
import { cpSync, existsSync, rmSync, writeFileSync, copyFileSync } from 'node:fs';
import { sites } from '../packages/shared/src/sites.js';

const out = '_site';
const dirs = { ivory: 'ivory-gold', royal: 'royal-burgundy', editorial: 'editorial' };

rmSync(out, { recursive: true, force: true });
cpSync('apps/dashboard/dist', out, { recursive: true });
for (const site of sites) {
  const src = `apps/${dirs[site.id]}/dist`;
  if (!existsSync(src)) throw new Error(`Missing build output: ${src}`);
  cpSync(src, `${out}/${site.path}`, { recursive: true });
}
writeFileSync(`${out}/.nojekyll`, '');
copyFileSync(`${out}/index.html`, `${out}/404.html`);
console.log(`GitHub Pages site assembled in ${out}/`);
