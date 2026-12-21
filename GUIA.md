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

## 4. Conectar a Netlify (publicación automática)
1. Entra a app.netlify.com e inicia sesión **con tu cuenta de GitHub**.
2. **Add new site → Import an existing project → GitHub** → elige `detailing-guys`.
3. Netlify lee solo la configuración (`netlify.toml`): comando `npm run build`, carpeta `dist`. Clic en **Deploy**.
4. En 1–2 minutos tendrás una dirección tipo `algo-random.netlify.app`. En **Site configuration → Change site name** puedes ponerle `detailingguys`.
5. Listo: cada vez que hagas `git push`, Netlify publica la nueva versión sola.

## 5. Conectar tu dominio de Squarespace (sin cambiar nameservers)
**En Netlify:**
1. **Domain management → Add a domain** → escribe tu dominio (ej. `detailingguys.mx`) → confirma.
2. Netlify te mostrará los registros a crear. Normalmente son:
   - **A** · host `@` · valor `75.2.60.5`
   - **CNAME** · host `www` · valor `TU-SITIO.netlify.app`
   *(Si Netlify te muestra valores distintos, usa los de Netlify.)*

**En Squarespace:**
1. Entra a **Domains** → tu dominio → **DNS** → **DNS Settings**.
2. Elimina **solo** el bloque **"Opciones predeterminadas de Squarespace"** (4 registros A `198.x.x.x`, el CNAME `www` → `ext-sq.squarespace.com` y el registro **HTTPS**). Ese bloque apunta a Squarespace y choca con Netlify.
3. **NO borres** el bloque **"Seguridad del correo electrónico"** (TXT de SPF, DMARC y DKIM), ni "Conectar dominio de Squarespace", ni ningún MX/TXT. *(Revisado el 21 dic 2026: tu dominio `detailingguys.mx` no tiene registros MX, o sea, no tiene correo conectado.)*
4. En **Custom Records → Add record** crea:
   - Tipo **A**, Host `@`, Data `75.2.60.5`
   - Tipo **CNAME**, Host `www`, Data `TU-SITIO.netlify.app`
5. Guarda. Puede tardar de minutos a 48 h en propagarse.

**De vuelta en Netlify:** en **Domain management → HTTPS** dale **Verify DNS configuration** y luego el certificado SSL se activa solo (candado 🔒).

**Último paso:** cuando el dominio funcione, cambia `https://www.detailingguys.mx/` en `index.html` (canonical, og:image y datos estructurados) por tu dominio real.

## 6. Checklist antes de anunciar el sitio
- [ ] Logo real
- [ ] Video real (< 5 MB)
- [ ] Fotos reales en servicios, antes/después y cierre
- [ ] Calificación de Google y 2–3 reseñas reales
- [ ] Datos PENDIENTES del aviso de privacidad
- [ ] Meta Pixel y GA4 activados
- [ ] Dominio real en `index.html`
- [ ] Probar la vista previa: pega tu link en un chat de WhatsApp contigo mismo
- [ ] Revisar Lighthouse (Chrome → clic derecho → Inspeccionar → Lighthouse)
