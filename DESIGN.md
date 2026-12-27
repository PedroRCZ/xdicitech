# xDiciTech — Design & Architecture System

Sistema visual y técnico actual de **xDiciTech** (Pedro Cruz · Machala, Ecuador), desplegado en Firebase Hosting (`https://xdicitech.web.app`).

## Paleta de Color (Live)

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg-obsidian` | `#050505` | Fondo principal oscuro (Hero, Marquee, Estudio, Proyectos, FAQ, Cotizador, Footer, `/bio`) |
| `--bg-stage` | `#0C0C0E` | Superficies elevadas (tarjetas de portafolio, modal, vista previa de WhatsApp, `/bio`) |
| `--bg-stage-hover` | `#141418` | Estados hover y botones secundarios oscuros |
| `--bg-recessed` | `#020203` | Contenedores de video y capturas web |
| `--bg-stone` | `#ECEAE4` | Hoja de inversión clara *Piedra Galería* (`#servicios`, `#proceso`, `#planes`) |
| `--bg-paper` | `#F7F6F2` | Tarjetas secundarias dentro de `#planes` |
| `--ink-white` / `--ink-primary` | `#FFFFFF` / `#F5F5F7` | Tipografía principal sobre oscuro |
| `--ink-secondary` | `#C8C8D0` | Copys secundarios sobre oscuro |
| `--ink-muted` | `#8A8A96` | Etiquetas mono, metadatos y hints |
| `--ink-obsidian` / `--ink-slate` | `#09090B` / `#27272D` | Tipografía sobre *Piedra Galería* |
| `--accent-signal` | `#FF4D00` (`#FF6A26` hover) | CTAs principales, categorías de Video/3D, acentos activos |
| `--accent-cobalt` | `#2563EB` (`#60A5FA` / `#93C5FD` tint) | Categorías de Páginas & Tiendas web |
| `--accent-emerald` | `#10B981` (`#34D399` tint) | Disponibilidad, indicadores *En vivo* y canal WhatsApp |

## Tipografía (Autoalojada en `/fonts/*.woff2`)

Se eliminó la dependencia externa de `fonts.googleapis.com` y `fonts.gstatic.com`. Todas las fuentes se sirven con caché inmutable (`max-age=31536000, immutable`) y `font-display: swap`:

- **Display:** `Kanit` (`500`, `600`, `700`, `900` — `latin` y `latin-ext`)
- **Body:** `Manrope` variable (`400..700` — `latin` y `latin-ext`)
- **Mono / Labels / Contadores:** `JetBrains Mono` variable (`400..700` — `latin` y `latin-ext`)

## Páginas y Rutas (`cleanUrls: true`)

- **`/` (`index.html`):** Landing editorial completa (Hero con doble CTA, marquee dual con `srcset`, `#estudio` con scroll-scrub, `#servicios` + `#proceso` + `#planes` con plazos visibles, `#proyectos` con 7 tarjetas sticky ordenadas por impacto de negocio, `#faq`, `#cotizador` con rubro opcional + vista previa en vivo de WhatsApp y enlaces nativos `wa.me`).
- **`/bio` (`bio.html`):** Hub móvil ultraligero para la biografía de Instagram (reemplaza Linktree en dominio propio).
- **`404.html`:** Pantalla de error temática estilo visor (`REC · ERR 404`).
- **`/manifest.webmanifest`:** Manifiesto PWA (`192×192` + `512×512` maskable) con accesos directos a `#cotizador`, `/bio` y `#proyectos`.

## Portafolio (Orden de Impacto de Negocio)

1. `vuelve` — Vuelve — Tarjetas de Clientes y Regalos (`web`)
2. `space-print-3d` — Space Print 3D — Catálogo y Cotizador (`web`)
3. `books-shop` — Books Shop — Librería & Cafetería Asiática (`web`)
4. `machala-incursion` — Machala "Incursión" (Doomsday) (`design`, MP4 con audio estéreo)
5. `machala-upside-down` — Machala "Upside Down" (`design`, MP4 vista previa silenciosa)
6. `videos-imposibles` — Comercial "Videos Imposibles" (`design`, MP4 vista previa silenciosa)
7. `spartan-resting` — Cinemática 3D "Spartan Resting" (`design`, MP4 vista previa silenciosa)

## Build y Despliegue

```bash
npm install
npm run build   # Compila Tailwind CSS y minifica styles.css, app.js y scroll-fx.js
npm run check   # Verifica sintaxis de fuentes y bundles minificados
```

- **Hosting:** Firebase Hosting (`xdicitech-6d3eb`, sitio `xdicitech`), ignorando fuentes sin minificar (`css/styles.css`, `js/app.js`, `js/scroll-fx.js`), `scripts/**` y `.github/**`.
- **Seguridad:** `Content-Security-Policy` estricto (`font-src 'self'`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy` y `Permissions-Policy`.
- **CI/CD:** `.github/workflows/firebase-hosting.yml` (push a `main` → `live`; PRs → canales de preview). Requiere el secreto `FIREBASE_SERVICE_ACCOUNT_XDICITECH_6D3EB` en GitHub.
