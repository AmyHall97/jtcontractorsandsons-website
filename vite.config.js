import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

// Rewrites clean URLs to Page 2 in `vite dev` and `vite preview`
// (so /price-guide works in Bolt's preview). In production, Cloudflare
// handles /price-guide via html_handling "auto-trailing-slash".
function cleanUrlRewrite(req, _res, next) {
  const [path, query] = (req.url || '').split('?');
  if (/^\/(price-guide|guide-price)\/?$/.test(path)) {
    req.url = '/price-guide.html' + (query ? '?' + query : '');
  }
  next();
}

const cleanUrls = {
  name: 'clean-urls',
  configureServer(server) {
    server.middlewares.use(cleanUrlRewrite);
  },
  configurePreviewServer(server) {
    server.middlewares.use(cleanUrlRewrite);
  },
};

export default defineConfig({
  plugins: [cleanUrls],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        priceGuide: resolve(root, 'price-guide.html'),
        guidePrice: resolve(root, 'guide-price.html'),
        notFound: resolve(root, '404.html'),
      },
    },
  },
});
