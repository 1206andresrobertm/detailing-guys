# Guía del sitio Detailing Guys

## 1. Qué cambiar tú misma (sin programar)

| Quiero cambiar… | Dónde |
|---|---|
| Número o mensajes de WhatsApp | `src/config.js` |
| Logo | Pon tu archivo como `public/assets/img/logo.png` (fondo transparente, ~280×96 px) |
| Video del hero | Reemplaza `public/assets/video/hero.mp4` (máx. 5 MB, horizontal, 8–15 s) |
| Imagen que se ve mientras carga el video | `public/assets/img/hero-poster.webp` |
| Fotos de servicios / antes-después / cierre | En `index.html` busca **REEMPLAZAR** |
| Reseñas y calificación de Google | En `index.html` busca **PENDIENTE** |
| Color dorado | `src/styles.css`, línea `--accent` |
| Aviso de privacidad | `aviso-privacidad.html` (busca **PENDIENTE**) |

**Fotos reales:** guárdalas en `public/assets/img/` en formato **WebP** (puedes convertirlas gratis en squoosh.app, calidad 70–75, ancho 1200 px) y cambia la dirección `https://images.unsplash.com/...` por `/assets/img/tu-foto.webp`.

**Antes/después real:** pon las dos fotos del mismo auto, mismo ángulo. En `index.html`, en la foto "antes", borra la clase `compare__before--fake` (ese filtro solo simula un auto sucio).

### Activar Meta Pixel y Google Analytics
En `index.html`, arriba, hay dos bloques desactivados. Quita las marcas `<!--` y `-->` que los rodean y pon tus IDs. Los clics a WhatsApp ya se registran solos:
- Meta: evento **Contact** (con `content_name` = botón o servicio)
- GA4: evento **whatsapp_click** (con `button_location` = botón o servicio). En GA4 registra `button_location` como *dimensión personalizada* para verla en reportes.

## 2. Ver el sitio en tu computadora
En la carpeta del proyecto:
```
npm install
npm run dev
```
Abre http://localhost:5173

## 3. Subir el proyecto a GitHub
1. Crea una cuenta en github.com (si no tienes).
2. Arriba a la derecha: **+ → New repository**. Nombre: `detailing-guys`. Déjalo **Private**. **No** marques "Add README". Clic en **Create repository**.
3. En la carpeta del proyecto ejecuta (cambia `TU-USUARIO`):
```
git init
git add .
git commit -m "Primera versión del sitio"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/detailing-guys.git
git push -u origin main
```
La primera vez te pedirá iniciar sesión en GitHub en una ventana del navegador.

**Para subir cambios después:**
```
git add .
git commit -m "Describe el cambio"
git push
```

## 4. Publicación automática (GitHub Pages, gratis)
El sitio se publica en **GitHub Pages** desde el repositorio `1206andresrobertm/detailing-guys` (público, requisito del plan gratis).
1. El archivo `.github/workflows/deploy.yml` hace todo: cada vez que haces `git push` a `main`, GitHub corre `npm run build` y publica la carpeta `dist`.
2. Para ver si una publicación salió bien: en GitHub → pestaña **Actions**. Palomita verde = publicado (tarda 1–2 min).
3. En **Settings → Pages** debe decir: Source **GitHub Actions**, Custom domain `detailingguys.mx` y **Enforce HTTPS** activado.
4. El archivo `public/CNAME` (contiene `detailingguys.mx`) le dice a GitHub cuál es tu dominio. **No lo borres.**

## 5. Dominio en Squarespace (sin cambiar nameservers)
En Squarespace → **Domains** → `detailingguys.mx` → **DNS** → **DNS Settings**, la sección **Registros personalizados** queda así:
- **A** · `@` · `185.199.108.153`
- **A** · `@` · `185.199.109.153`
- **A** · `@` · `185.199.110.153`
- **A** · `@` · `185.199.111.153`
- **CNAME** · `www` · `1206andresrobertm.github.io`
- **TXT** · `fb` · (link de Facebook Ads, ya existía; no se tocó)

**NO borres** el bloque **"Seguridad del correo electrónico"** (TXT de SPF, DMARC y DKIM) ni "Conectar dominio de Squarespace". *(Revisado el 21 dic 2026: el dominio no tiene registros MX, o sea, no tiene correo conectado.)*

Los cambios de DNS tardan de minutos a 48 h en propagarse. Cuando GitHub detecta el dominio, emite el certificado SSL (candado 🔒) solo.

**Nota:** el proyecto viejo de Netlify quedó en privado y ya no se usa; puedes borrarlo cuando quieras.

## 6. Checklist antes de anunciar el sitio
- [ ] Logo real
- [ ] Video real (< 5 MB)
- [ ] Fotos reales en servicios, antes/después y cierre
- [ ] Calificación de Google y 2–3 reseñas reales
- [ ] Datos PENDIENTES del aviso de privacidad
- [ ] Meta Pixel y GA4 activados
- [x] Dominio real en `index.html`
- [ ] Probar la vista previa: pega tu link en un chat de WhatsApp contigo mismo
- [ ] Revisar Lighthouse (Chrome → clic derecho → Inspeccionar → Lighthouse)
