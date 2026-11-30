// `node scripts/run-all.mjs dev|preview` — starts every app at once, each on its own port.
import concurrently from 'concurrently';
import { appDirs } from './apps.mjs';

const task = process.argv[2] || 'dev';
const { result } = concurrently(
  appDirs.map((dir) => ({ command: `npm run ${task} -w apps/${dir}`, name: dir })),
  { killOthers: ['failure'], prefixColors: ['yellow', 'magenta', 'cyan', 'green', 'blue', 'red', 'white'] }
);
result.catch(() => process.exit(1));
