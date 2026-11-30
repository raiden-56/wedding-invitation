import { PORTS, sites } from './src/sites.js';

/**
 * Shared Vite settings for every app.
 * - Locally: each app on its own port (packages/shared/src/sites.js → PORTS), base '/'.
 * - GitHub Pages build (PAGES_REPO=<repo-name> npm run build:pages): one site at /<repo>/,
 *   dashboard at the root and each invitation in its own sub-folder.
 */
export function appConfig(key, command) {
  const repo = process.env.PAGES_REPO;
  const root = command === 'build' && repo ? `/${repo}/` : '';
  const path = key === 'dashboard' ? '' : sites.find((s) => s.id === key).path;
  return {
    base: root ? root + path : '/',
    define: { __SITE_ROOT__: JSON.stringify(root) },
    server: { port: PORTS[key], strictPort: true },
    preview: { port: PORTS[key], strictPort: true },
  };
}
