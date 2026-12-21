import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { siWhatsapp, siInstagram, siTiktok, siFacebook } from 'simple-icons';

// Inserta los íconos de WhatsApp y redes (marcas) en cada página
const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${[
  ['whatsapp', siWhatsapp], ['instagram', siInstagram], ['tiktok', siTiktok], ['facebook', siFacebook],
].map(([id, i]) => `<symbol id="i-${id}" viewBox="0 0 24 24"><path d="${i.path}"/></symbol>`).join('')}</svg>`;

export default defineConfig({
  plugins: [{
    name: 'icon-sprite',
    transformIndexHtml: (html) => html.replace('<!--ICON_SPRITE-->', sprite),
  }],
  build: {
    assetsDir: '_app', // código del sitio (con caché larga)
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        privacidad: resolve(import.meta.dirname, 'aviso-privacidad.html'),
      },
    },
  },
});
