// Discovers every app in apps/ that has an entry point, so new invitations need no script edits.
import { existsSync, readdirSync } from 'node:fs';

export const appDirs = readdirSync('apps', { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(`apps/${d.name}/src/App.jsx`))
  .map((d) => d.name);
