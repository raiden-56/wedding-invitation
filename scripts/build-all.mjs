// Builds every app one after another (vite build), stopping on the first failure.
import { execSync } from 'node:child_process';
import { appDirs } from './apps.mjs';

for (const dir of appDirs) {
  console.log(`\n▸ Building ${dir}`);
  execSync(`npm run build -w apps/${dir}`, { stdio: 'inherit' });
}
