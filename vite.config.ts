import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, '.', '');
  // Configurable base path for GitHub Pages (e.g. '/gift-exchange-react/')
  // In local dev (`vite`), default to '/' so localhost works seamlessly.
  const rawBase =
    env.VITE_BASE_PATH ||
    (command === 'build' ? '/gift-exchange-react/' : '/');
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'icons/icon-192x192.png',
          'icons/icon-512x512.png',
          'icons/icon-maskable-512x512.png',
          'icons/apple-touch-icon.png',
          'icons/icon.svg',
        ],
        manifestFilename: 'manifest.json',
        manifest: {
          name: 'Santa Spin — Secret Santa Gift Exchange',
          short_name: 'Santa Spin',
          description:
            'Playful holiday board-game Secret Santa gift exchange with Instant Match & Prize Wheel modes. Works 100% offline.',
          theme_color: '#C82838',
          background_color: '#FDF6E7',
          display: 'standalone',
          orientation: 'portrait',
          start_url: base,
          scope: base,
          categories: ['games', 'entertainment', 'lifestyle'],
          icons: [
            {
              src: `${base}icons/icon-192x192.png`,
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: `${base}icons/icon-512x512.png`,
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: `${base}icons/icon-maskable-512x512.png`,
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2,json}'],
          navigateFallback: `${base}index.html`,
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'google-fonts-stylesheets',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-webfonts',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
      }),
    ],
  };
});
