// Combines the built apps into one static site for GitHub Pages:
//   _site/                ← dashboard
//   _site/<site.path>     ← each invitation (see packages/shared/src/sites.js)
import { copyFileSync, cpSync, existsSync, rmSync, writeFileSync } from 'node:fs';
import { sites } from '../packages/shared/src/sites.js';

// site id → folder in apps/
const dirs = {
  ivory: 'ivory-gold',
  royal: 'royal-burgundy',
  editorial: 'editorial',
  garden: 'garden',
  celestial: 'celestial',
  kasavu: 'kasavu',
  bollywood: 'bollywood',
  birthdayPastel: 'birthday-pastel',
  birthdayLove: 'birthday-love',
  birthdayGold: 'birthday-gold',
  babyshower: 'baby-shower',
  naming: 'naming-ceremony',
  celebrate: 'family-function',
  fbTwinkle: 'fb-twinkle',
  fbJungle: 'fb-jungle',
  fbOnederland: 'fb-onederland',
  fbSea: 'fb-sea',
};

const out = '_site';
rmSync(out, { recursive: true, force: true });
cpSync('apps/dashboard/dist', out, { recursive: true });
for (const site of sites) {
  if (site.draft) continue;
  const src = `apps/${dirs[site.id]}/dist`;
  if (!existsSync(src)) throw new Error(`Missing build output for ${site.id}: ${src}`);
  cpSync(src, `${out}/${site.path}`, { recursive: true });
}
writeFileSync(`${out}/.nojekyll`, '');
copyFileSync(`${out}/index.html`, `${out}/404.html`);
console.log(`GitHub Pages site assembled in ${out}/ (${sites.filter((s) => !s.draft).length} invitations + dashboard)`);
