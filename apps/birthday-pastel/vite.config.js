import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { appConfig } from '@wedding/shared/vite';

// Port and base path come from packages/shared (local ports vs. GitHub Pages sub-folder).
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  resolve: { dedupe: ['react', 'react-dom', 'framer-motion'] },
  ...appConfig('birthdayPastel', command),
}));
