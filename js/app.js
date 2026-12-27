/**
 * ==========================================================================
 * xDiciTech — App Logic: Dual Marquee, Sticky Projects & Cuberto Pill Inquiry
 * Archivo: js/app.js
 * ==========================================================================
 */

const WHATSAPP_PHONE = "593998985649";

function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

// Inline SVG icon helper (replaces external Phosphor Icons CDN)
function svgIcon(name, className = 'w-4 h-4 shrink-0') {
    switch (name) {
        case 'arrow-up-right':
            return `<svg viewBox="0 0 24 24" class="icon-arrow-up-right ${className}" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>`;
        case 'arrow-right':
            return `<svg viewBox="0 0 24 24" class="icon-arrow-right ${className}" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>`;
        case 'check':
            return `<svg viewBox="0 0 24 24" class="${className}" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;
        case 'play':
            return `<svg viewBox="0 0 24 24" class="${className}" fill="currentColor" aria-hidden="true"><path d="M7.5 5.25c0-.8.88-1.29 1.56-.87l10.2 6.25a1.02 1.02 0 0 1 0 1.74l-10.2 6.25A1.02 1.02 0 0 1 7.5 17.75V5.25Z"/></svg>`;
        default:
            return '';
    }
}

// ==========================================================================
// 1. PORTFOLIO DATA (LENGUAJE CLARO, COMERCIAL Y CERCANO)
// ==========================================================================
const portfolioProjects = [
    {
        id: 'p1',
        slug: 'vuelve',
        category: 'web',
        categoryLabel: 'PLATAFORMA EN VIVO · FIDELIZACIÓN',
        badge: 'Sistema Web en Producción',
        title: 'Vuelve — Tarjetas de Clientes y Regalos',
        subtitle: 'Sistema para que cafeterías, tiendas y locales premien a sus clientes frecuentes desde el celular sin instalar nada.',
        description: 'Con Vuelve, el cliente solo escanea un código QR en el mostrador y guarda su tarjeta de sellos en el teléfono en 10 segundos (incluso en Google Wallet). El negocio premia compras repetidas, envía tarjetas de regalo animadas y ve cuántas ventas vuelven.',
        highlights: [
            'El cliente guarda su tarjeta en 10 segundos sin descargar aplicaciones',
            'Tarjetas de regalo digitales listas para compartir por WhatsApp',
            'Panel sencillo para que el dueño vea clientes recurrentes y ventas'
        ],
        screenshot: 'images/projects/vuelve-hero.webp',
        screenshot480: 'images/projects/vuelve-hero-480.webp',
        liveUrl: 'https://vuelv.web.app/landing',
        liveDomain: 'vuelv.web.app/landing',
        tech: ['Clientes Frecuentes', 'Código QR', 'Google Wallet', 'Tarjetas de Regalo'],
        inquiryPills: ['Página web'],
        accent: 'cobalt'
    },
    {
        id: 'p_spaceprint',
        slug: 'space-print-3d',
        category: 'web',
        categoryLabel: 'TIENDA ONLINE · VISOR 3D',
        badge: 'Tienda Digital + WhatsApp',
        title: 'Space Print 3D — Catálogo y Cotizador',
        subtitle: 'Tienda en línea con más de 65 productos e impresión 3D personalizada con pedidos directos a WhatsApp.',
        description: 'Página y catálogo real para Space Print 3D en Machala (con envíos a todo Ecuador). Los clientes exploran figuras por material, revisan trabajos reales o suben su propio modelo 3D para cotizar medidas y enviar su pedido directo a WhatsApp.',
        highlights: [
            'Catálogo rápido con más de 65 productos y carrito directo a WhatsApp',
            'Visor interactivo donde el cliente mira su pieza en 3D antes de pedir',
            'Panel fácil para que el dueño actualice fotos, precios y productos'
        ],
        screenshot: 'images/projects/spaceprint3d-hero.webp',
        screenshot480: 'images/projects/spaceprint3d-hero-480.webp',
        liveUrl: 'https://spaceprint3d.run.place/',
        liveDomain: 'spaceprint3d.run.place',
        tech: ['Catálogo Online', 'Pedidos a WhatsApp', 'Visor 3D', 'Autoadministrable'],
        inquiryPills: ['Catálogo a WhatsApp', 'Página web'],
        accent: 'cobalt'
    },
    {
        id: 'p_booksshop',
        slug: 'books-shop',
        category: 'web',
        categoryLabel: 'WEB DE MARCA · PEDIDOS A WHATSAPP',
        badge: 'Sitio Web en Producción',
        title: 'Books Shop — Librería & Cafetería Asiática',
        subtitle: 'Sitio editorial para la primera librería-cafetería de El Oro: novedades, postres japoneses, regalos y pedidos directo a WhatsApp.',
        description: 'Experiencia web creada para Books Shop en Machala y Pasaje (con envíos a todo Ecuador). Presenta novedades literarias, carta de mochis y bubble tea, regalos artesanales, plan acumulativo, postulaciones, franquicias y su tarjeta de clientes frecuentes Vuelve en una web cálida y veloz conectada a WhatsApp.',
        highlights: [
            'Vitrina de libros, cafetería japonesa y regalos artesanales con pedidos directo a WhatsApp',
            'Secciones para plan acumulativo, dos sucursales en El Oro, empleo y franquicias',
            'Integrada con tarjeta digital de fidelización Vuelve (QR y Google Wallet)'
        ],
        screenshot: 'images/projects/books-shop-ec-hero.webp',
        screenshot480: 'images/projects/books-shop-ec-hero-480.webp',
        liveUrl: 'https://books-shop-ec.web.app/',
        liveDomain: 'books-shop-ec.web.app',
        tech: ['Web Editorial', 'Pedidos a WhatsApp', 'Multisucursal', 'Fidelización QR'],
        inquiryPills: ['Página web', 'Catálogo a WhatsApp'],
        accent: 'cobalt'
    },
    {
        id: 'p_incursion',
        slug: 'machala-incursion',
        category: 'design',
        categoryLabel: 'EFECTOS VISUALES · CINE IA',
        badge: 'Incursión VFX en Machala',
        title: 'Machala "Incursión" (Doomsday)',
        subtitle: 'Una ciudad invertida descendiendo desde el cielo sobre Machala y Puerto Bolívar con acabado de superproducción.',
        description: 'Inspirada en las incursiones de Avengers: Doomsday, esta pieza transforma el malecón de Puerto Bolívar y la catedral de Machala en una escena cinematográfica con otro mundo chocando desde el cielo, estelas de impacto y diseño sonoro envolvente.',
        highlights: [
            'Escenarios reales de Machala y Puerto Bolívar integrados con VFX e IA generativa',
            'Composición de doble horizonte, estelas atmosféricas y ritmo de tráiler de cine',
            'Formato vertical 9:16 diseñado para máximo impacto en Instagram Reels y TikTok'
        ],
        tech: ['Efectos Visuales', 'Cine IA', 'Campaña Viral', 'Vertical 9:16'],
        inquiryPills: ['Video comercial', 'Animación 3D'],
        accent: 'signal',
        video: 'videos/machala_incursion.mp4',
        hasAudio: true,
        poster: 'videos/machala_incursion.webp',
        reelUrl: 'https://www.instagram.com/reel/DhRtdX2tzTQ/'
    },
    {
        id: 'p2',
        slug: 'machala-upside-down',
        category: 'design',
        categoryLabel: 'EFECTOS VISUALES · CAMPAÑA VIRAL',
        badge: 'Campaña Viral en Machala',
        title: 'Machala "Upside Down"',
        subtitle: 'El monumento más famoso de Machala transformado al estilo Stranger Things para captar todas las miradas.',
        description: 'Tomamos un lugar que toda la ciudad reconoce y lo transformamos con efectos de cine y tormenta eléctrica. Una pieza creada para detener el dedo al hacer scroll, generar conversación y lograr miles de reproducciones orgánicas.',
        highlights: [
            'Lugar real de la ciudad intervenido con efectos de película',
            'Historia visual pensada para que la gente la comparta sola',
            'Ideal para lanzamientos, eventos y campañas que buscan hacerse notar'
        ],
        tech: ['Efectos Visuales', 'Campaña Local', 'Alto Alcance', 'Reels & TikTok'],
        inquiryPills: ['Video comercial', 'Animación 3D'],
        accent: 'signal',
        video: 'videos/stranger_things_machala.mp4',
        hasAudio: false,
        poster: 'videos/stranger_things_machala.webp',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DRh56HCjPyJ/'
    },
    {
        id: 'p_veo',
        slug: 'videos-imposibles',
        category: 'design',
        categoryLabel: 'VIDEO COMERCIAL · CINE IA',
        badge: 'Spot Publicitario',
        title: 'Comercial "Videos Imposibles"',
        subtitle: 'Anuncio con acabado de película creado en estudio digital, sin costos de filmación en exteriores.',
        description: 'Una escena de alto impacto en medio del desierto con luz, movimiento y sonido dignos de cine. Demuestra cómo cualquier negocio puede lanzar comerciales memorables sin gastar miles de dólares alquilando cámaras, autos o locaciones.',
        highlights: [
            'Acabado visual de gran marca accesible para negocios reales',
            'Color, ritmo y sonido pensados para retener la mirada desde el segundo 1',
            'Listo en formato vertical para Instagram, TikTok y anuncios pagados'
        ],
        tech: ['Anuncio de Cine', 'Redes Sociales', 'Edición Profesional', 'Vertical 9:16'],
        inquiryPills: ['Video comercial'],
        accent: 'signal',
        video: 'videos/veo_videos_imposibles.mp4',
        hasAudio: false,
        poster: 'videos/veo_videos_imposibles.webp',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DQwlkVujSMD/'
    },
    {
        id: 'p_spartan',
        slug: 'spartan-resting',
        category: 'design',
        categoryLabel: 'ANIMACIÓN 3D · ESTÉTICA ESPACIAL',
        badge: 'Escena 3D Cinemática',
        title: 'Cinemática 3D "Spartan Resting"',
        subtitle: 'Personaje espacial renderizado en 3D con iluminación realista, reflejos en el casco y estética de ciencia ficción.',
        description: 'Pieza de animación 3D creada para mostrar el nivel de detalle, iluminación y atmósfera espacial que podemos llevar a la presentación de un producto, logotipo o campaña especial de tu marca.',
        highlights: [
            'Acabado 3D detallado con reflejos de luz naturales sobre materiales',
            'Movimiento de cámara suave con estética de cine y ciencia ficción',
            'Atmósfera sci-fi con sonido completo disponible en el Reel de Instagram'
        ],
        tech: ['Animación 3D', 'Iluminación de Estudio', 'Diseño Sonoro', 'Estética Sci-Fi'],
        inquiryPills: ['Animación 3D'],
        accent: 'signal',
        video: 'videos/spartan_halo_render.mp4',
        hasAudio: false,
        poster: 'videos/spartan_halo_render.webp',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DbHoou8OMe9/'
    }
];

// ==========================================================================
// 2. DUAL COUNTER-SCROLLING MARQUEE (REAL MEDIA TILES)
// ==========================================================================
function renderDualMarquee() {
    const row1 = document.getElementById('marquee-row-1');
    const row2 = document.getElementById('marquee-row-2');
    const wall = document.getElementById('reel-wall');
    if (!row1 || !row2) return;

    const baseTiles = [
        { id: 'p1', img: 'images/projects/vuelve-hero.webp', img480: 'images/projects/vuelve-hero-480.webp', label: 'Vuelve Tarjetas Digitales' },
        { id: 'p_spaceprint', img: 'images/projects/spaceprint3d-hero.webp', img480: 'images/projects/spaceprint3d-hero-480.webp', label: 'Space Print 3D Tienda Online' },
        { id: 'p_booksshop', img: 'images/projects/books-shop-ec-hero.webp', img480: 'images/projects/books-shop-ec-hero-480.webp', label: 'Books Shop Librería y Cafetería' },
        { id: 'p_incursion', img: 'videos/machala_incursion.webp', label: 'Machala Incursión Doomsday VFX' },
        { id: 'p2', img: 'videos/stranger_things_machala.webp', label: 'Machala Upside Down' },
        { id: 'p_veo', img: 'videos/veo_videos_imposibles.webp', label: 'Comercial Videos Imposibles' },
        { id: 'p_spartan', img: 'videos/spartan_halo_render.webp', label: 'Cinemática 3D Spartan' }
    ];

    const row1Items = [...baseTiles, ...baseTiles];
    const reversedTiles = baseTiles.slice().reverse();
    const row2Items = [...reversedTiles, ...reversedTiles];

    const buildTileImg = (item, isDuplicate) => {
        const srcsetAttr = item.img480
            ? ` srcset="${item.img480} 480w, ${item.img} 1024w" sizes="(max-width: 639px) 260px, (max-width: 1023px) 340px, 420px"`
            : '';
        return `<img src="${item.img480 || item.img}"${srcsetAttr} alt="${isDuplicate ? '' : item.label}" width="420" height="268" loading="lazy" decoding="async">`;
    };

    const buildTile = (item, isDuplicate) => {
        if (isDuplicate) {
            return `<div data-project-id="${item.id}" aria-hidden="true" class="marquee-tile group">${buildTileImg(item, true)}</div>`;
        }
        return `<button type="button" onclick="openProjectModal('${item.id}')" aria-label="Ver proyecto ${item.label}" class="marquee-tile group">${buildTileImg(item, false)}</button>`;
    };

    row1.innerHTML = row1Items.map((item, idx) => buildTile(item, idx >= baseTiles.length)).join('');
    row2.innerHTML = row2Items.map((item) => buildTile(item, true)).join('');

    if (wall && !wall.dataset.marqueeClickBound) {
        wall.dataset.marqueeClickBound = 'true';
        wall.addEventListener('click', (e) => {
            const tile = e.target.closest('[data-project-id]');
            if (tile && tile.dataset.projectId) {
                openProjectModal(tile.dataset.projectId);
            }
        });
    }
}

// ==========================================================================
// 3. STICKY-STACKING PROJECTS
// ==========================================================================
let currentPortfolioFilter = 'all';

function updateFilterCounts() {
    const counts = {
        all: portfolioProjects.length,
        design: portfolioProjects.filter(p => p.category === 'design').length,
        web: portfolioProjects.filter(p => p.category === 'web').length
    };
    Object.entries(counts).forEach(([key, count]) => {
        const el = document.getElementById(`filter-count-${key}`);
        if (el) el.textContent = `(${count})`;
    });
}

function onCardVideoPointerEnter(videoEl, event) {
    if (!videoEl) return;
    if (event && event.pointerType && event.pointerType !== 'mouse') return;
    if (window.matchMedia && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    videoEl.play().catch(() => {});
}

function onCardVideoPointerLeave(videoEl) {
    if (!videoEl) return;
    videoEl.pause();
}

function renderPortfolio(filter = 'all') {
    const container = document.getElementById('portfolio-stack');
    if (!container) return;

    const filtered = filter === 'all'
        ? portfolioProjects
        : portfolioProjects.filter(p => p.category === filter);

    container.innerHTML = filtered.map((p, idx) => {
        const indexNum = String(idx + 1).padStart(2, '0');
        const safeTitle = p.title.replace(/"/g, '&quot;');
        const accentColor = p.accent === 'cobalt' ? 'text-[#60A5FA]' : 'text-[#FF6A26]';
        const screenshotSrcset = p.screenshot480
            ? ` srcset="${p.screenshot480} 480w, ${p.screenshot} 1024w" sizes="(max-width: 1023px) 94vw, 640px"`
            : '';

        const primaryVisual = p.video ? `
            <div role="button" tabindex="0" onclick="openProjectModal('${p.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openProjectModal('${p.id}');}" aria-label="Ver video ${safeTitle}" class="stack-media-tile relative aspect-[16/10] lg:h-full cursor-pointer">
                <video src="${p.video}" poster="${p.poster}" loop muted playsinline preload="none"
                    onpointerenter="onCardVideoPointerEnter(this, event)" onpointerleave="onCardVideoPointerLeave(this)"
                    class="portfolio-media-zoom w-full h-full object-cover"></video>
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none"></div>
                <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <span class="px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-sm border border-white/20 font-sans font-semibold text-xs text-white inline-flex items-center gap-1.5">
                        ${svgIcon('play', 'w-3.5 h-3.5 text-[#FF4D00] shrink-0')}
                        <span>Ver video</span>
                    </span>
                    <span class="px-2.5 py-1 rounded-full bg-black/75 font-mono text-[10px] text-[#C8C8D0]">VIDEO</span>
                </div>
            </div>
        ` : (p.reelUrl && p.poster) ? `
            <div role="button" tabindex="0" onclick="openProjectModal('${p.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openProjectModal('${p.id}');}" aria-label="Ver reel ${safeTitle}" class="stack-media-tile relative aspect-[16/10] lg:h-full cursor-pointer">
                <img src="${p.poster}" alt="Vista previa de ${safeTitle}" width="409" height="729" loading="lazy" decoding="async" class="portfolio-media-zoom w-full h-full object-cover object-center">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none"></div>
                <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <span class="px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-sm border border-white/20 font-sans font-semibold text-xs text-white inline-flex items-center gap-1.5">
                        ${svgIcon('play', 'w-3.5 h-3.5 text-[#FF4D00] shrink-0')}
                        <span>Ver reel</span>
                    </span>
                    <span class="px-2.5 py-1 rounded-full bg-black/75 font-mono text-[10px] text-[#C8C8D0]">REEL IG</span>
                </div>
            </div>
        ` : `
            <div role="button" tabindex="0" onclick="openProjectModal('${p.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openProjectModal('${p.id}');}" aria-label="Ver detalle de ${safeTitle}" class="stack-media-tile relative aspect-[16/10] lg:h-full cursor-pointer flex flex-col">
                <div class="h-8 px-4 bg-[#141418] border-b border-white/10 flex items-center justify-between shrink-0">
                    <div class="flex items-center gap-1.5" aria-hidden="true">
                        <span class="w-2 h-2 rounded-full bg-white/25"></span>
                        <span class="w-2 h-2 rounded-full bg-white/25"></span>
                        <span class="w-2 h-2 rounded-full bg-white/25"></span>
                    </div>
                    <span class="font-mono text-[11px] text-[#8A8A96] truncate px-2 inline-flex items-center gap-1.5">
                        <span class="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                        <span>${p.liveDomain || p.liveUrl}</span>
                    </span>
                    ${svgIcon('arrow-up-right', 'w-3.5 h-3.5 text-[#60A5FA] shrink-0')}
                </div>
                <div class="relative flex-1 overflow-hidden bg-[#020203]">
                    <img src="${p.screenshot}"${screenshotSrcset} alt="Vista previa de ${safeTitle}" width="1024" height="640" loading="lazy" decoding="async" class="portfolio-media-zoom w-full h-full object-cover object-top">
                </div>
            </div>
        `;

        const actionBtn = p.liveUrl ? `
            <div class="flex flex-wrap items-center gap-2 shrink-0">
                <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-press cta-outline-pill">
                    <span>Visitar web</span>
                    ${svgIcon('arrow-up-right', 'w-3.5 h-3.5 shrink-0')}
                </a>
                <button type="button" onclick="openProjectModal('${p.id}')" class="btn-press px-4 py-2.5 rounded-full bg-[#FF4D00] text-[#050505] font-display font-semibold text-xs sm:text-sm uppercase tracking-wider">
                    Detalle
                </button>
            </div>
        ` : `
            <button type="button" onclick="openProjectModal('${p.id}')" class="btn-press cta-outline-pill shrink-0">
                <span>${(!p.video && p.reelUrl) ? 'Ver reel' : 'Ver video'}</span>
                ${svgIcon('play', 'w-3.5 h-3.5 text-[#FF4D00] shrink-0')}
            </button>
        `;

        return `
            <div class="stack-card-slot">
                <article class="stack-card p-5 sm:p-7 md:p-9" style="--stack-index: ${idx};">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 sm:pb-6 mb-5 sm:mb-7 border-b border-white/15">
                        <div class="flex items-center gap-4 sm:gap-6 min-w-0">
                            <span class="font-display font-black text-4xl sm:text-6xl md:text-7xl leading-none text-white/90 shrink-0">${indexNum}</span>
                            <div class="min-w-0">
                                <span class="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider ${accentColor} block">${p.categoryLabel}</span>
                                <h3 class="font-display font-bold text-xl sm:text-2xl md:text-3xl text-white leading-tight text-balance">${p.title}</h3>
                            </div>
                        </div>
                        ${actionBtn}
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
                        <div class="lg:col-span-5 flex flex-col justify-between gap-6 py-1">
                            <p class="text-sm sm:text-base text-[#C8C8D0] leading-relaxed">${p.description}</p>

                            <div class="pt-5 border-t border-white/15 space-y-4">
                                <ul class="space-y-2.5">
                                    ${(p.highlights || []).map(h => `
                                        <li class="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5F5F7]">
                                            ${svgIcon('check', 'w-4 h-4 text-[#FF4D00] mt-0.5 shrink-0')}
                                            <span>${h}</span>
                                        </li>
                                    `).join('')}
                                </ul>
                                <div class="flex flex-wrap gap-1.5 pt-1">
                                    ${p.tech.map(t => `<span class="px-2.5 py-1 rounded-full bg-[#141418] border border-white/12 font-sans text-xs text-[#C8C8D0]">${t}</span>`).join('')}
                                </div>
                            </div>
                        </div>

                        <div class="lg:col-span-7">
                            ${primaryVisual}
                        </div>
                    </div>
                </article>
            </div>
        `;
    }).join('');

    if (typeof window.initStickyStackCards === 'function') {
        window.initStickyStackCards();
    }
    window.refreshScrollMetrics?.();
}

function readStoredUtm() {
    try {
        const raw = window.sessionStorage.getItem('xdicitech_utm');
        return raw ? JSON.parse(raw) : {};
    } catch (_) {
        return {};
    }
}

function captureUtmParams() {
    try {
        const params = new URLSearchParams(window.location.search);
        const utm = {};
        ['utm_source', 'utm_medium', 'utm_campaign'].forEach(key => {
            const val = params.get(key);
            if (val) utm[key] = val.slice(0, 100);
        });
        if (Object.keys(utm).length > 0) {
            window.sessionStorage.setItem('xdicitech_utm', JSON.stringify(utm));
        }
    } catch (_) {}
}

function trackEvent(eventName, params = {}) {
    const payload = { ...readStoredUtm(), ...params };
    if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, payload);
    }
    if (typeof window.plausible === 'function') {
        window.plausible(eventName, { props: payload });
    }
}

function findProjectByKey(key) {
    if (!key) return null;
    const normalized = String(key).trim().toLowerCase();
    return portfolioProjects.find(p => p.id.toLowerCase() === normalized || (p.slug && p.slug.toLowerCase() === normalized)) || null;
}

function syncProjectUrlParam(slugOrNull) {
    if (!window.history || typeof window.history.replaceState !== 'function') return;
    try {
        const url = new URL(window.location.href);
        if (slugOrNull) {
            url.searchParams.set('proyecto', slugOrNull);
        } else {
            url.searchParams.delete('proyecto');
            url.searchParams.delete('p');
        }
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (_) {}
}

function copyProjectLink(slug, btnEl) {
    const shareUrl = `${window.location.origin}/?proyecto=${encodeURIComponent(slug)}`;
    const markCopied = () => {
        if (!btnEl) return;
        const original = btnEl.dataset.originalLabel || btnEl.textContent;
        btnEl.dataset.originalLabel = original;
        btnEl.textContent = '¡Copiado!';
        clearTimeout(btnEl._copyTimer);
        btnEl._copyTimer = setTimeout(() => {
            btnEl.textContent = original;
        }, 1800);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(shareUrl).then(markCopied).catch(() => {
            fallbackCopyText(shareUrl, markCopied);
        });
    } else {
        fallbackCopyText(shareUrl, markCopied);
    }
    trackEvent('project_share_copy', { project: slug });
}

function fallbackCopyText(text, onDone) {
    try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        if (typeof onDone === 'function') onDone();
    } catch (_) {}
}

function filterPortfolio(category) {
    currentPortfolioFilter = category;
    ['all', 'design', 'web'].forEach(b => {
        const el = document.getElementById(`filter-${b}`);
        if (!el) return;
        const active = b === category;
        el.setAttribute('aria-pressed', active ? 'true' : 'false');
        el.className = active
            ? 'filter-btn btn-press px-5 py-2.5 rounded-full font-display font-semibold text-xs sm:text-sm uppercase tracking-wider bg-[#FF4D00] text-[#050505]'
            : 'filter-btn btn-press px-5 py-2.5 rounded-full font-display font-medium text-xs sm:text-sm uppercase tracking-wider bg-[#0C0C0E] text-[#C8C8D0] border border-white/20';
    });
    renderPortfolio(category);
    trackEvent('portfolio_filter', { category });
}

// ==========================================================================
// 4. MODAL NATIVO (<dialog>) & MENÚ MÓVIL
// ==========================================================================
let activeModalProjectId = null;

function getModalNavigationList() {
    if (currentPortfolioFilter !== 'all') {
        const filtered = portfolioProjects.filter(p => p.category === currentPortfolioFilter);
        if (filtered.some(p => p.id === activeModalProjectId)) {
            return filtered;
        }
    }
    return portfolioProjects;
}

function navigateProjectModal(delta) {
    const list = getModalNavigationList();
    if (!list.length) return;
    const idx = list.findIndex(p => p.id === activeModalProjectId);
    const base = idx === -1 ? 0 : idx;
    const nextIdx = (base + delta + list.length) % list.length;
    openProjectModal(list[nextIdx].id);
}

function requestSimilarProject(projectId) {
    const project = findProjectByKey(projectId);
    if (!project) return;
    closeProjectModal();
    selectPlanAndScroll(
        project.inquiryPills || ['Video comercial'],
        `Me gustó ${project.title} y quiero algo similar para mi negocio.`
    );
}

function shareProjectLink(projectIdOrSlug, btnEl) {
    const project = findProjectByKey(projectIdOrSlug);
    const slug = (project && (project.slug || project.id)) || projectIdOrSlug;
    const title = (project && project.title) || 'xDiciTech';
    const shareUrl = `${window.location.origin}/?proyecto=${encodeURIComponent(slug)}`;
    if (typeof navigator.share === 'function') {
        navigator.share({
            title: `${title} — xDiciTech`,
            text: 'Mira este proyecto de xDiciTech',
            url: shareUrl
        }).then(() => {
            trackEvent('project_share_native', { project: slug });
        }).catch((err) => {
            if (err && err.name === 'AbortError') return;
            copyProjectLink(slug, btnEl);
        });
        return;
    }
    copyProjectLink(slug, btnEl);
}

function unmuteModalVideo() {
    const video = document.getElementById('modal-active-video');
    const btn = document.getElementById('modal-unmute-btn');
    if (video) {
        video.muted = false;
        video.play().catch(() => {});
    }
    if (btn) btn.hidden = true;
}

function initModalVideoPlayback(project) {
    if (!project || !project.video) return;
    const video = document.getElementById('modal-active-video');
    if (!video) return;
    const unmuteBtn = document.getElementById('modal-unmute-btn');

    if (project.hasAudio === false) {
        video.muted = true;
        video.play().catch(() => {});
        return;
    }

    video.addEventListener('volumechange', () => {
        if (unmuteBtn && !video.muted) {
            unmuteBtn.hidden = true;
        }
    });

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
            video.muted = true;
            if (unmuteBtn) unmuteBtn.hidden = false;
            video.play().catch(() => {});
        });
    }
}

function openProjectModal(projectId, options = {}) {
    const project = findProjectByKey(projectId);
    if (!project) return;

    const content = document.getElementById('project-modal-content');
    const modal = document.getElementById('project-modal');
    if (!content || !modal) return;

    activeModalProjectId = project.id;
    const navList = getModalNavigationList();
    const navIdx = Math.max(0, navList.findIndex(p => p.id === project.id));
    const navLabel = `${String(navIdx + 1).padStart(2, '0')} / ${String(navList.length).padStart(2, '0')}`;

    const safeTitleAttr = project.title.replace(/"/g, '&quot;');
    const projectSlug = project.slug || project.id;
    const shareBtnHtml = (typeof navigator.share === 'function')
        ? `<button type="button" onclick="shareProjectLink('${project.id}', this)" class="btn-press px-4 py-2.5 rounded-full bg-[#141418] border border-white/15 text-[#C8C8D0] hover:text-white text-xs font-display uppercase tracking-wider font-semibold">Compartir</button>`
        : '';

    const modalNavHtml = `
        <div class="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-white/15 pr-12">
            <div class="flex items-center gap-2">
                <button type="button" onclick="navigateProjectModal(-1)" aria-label="Proyecto anterior" class="btn-press px-3 py-1.5 rounded-full bg-[#141418] border border-white/15 text-xs font-mono text-[#C8C8D0] hover:text-white">← Anterior</button>
                <span class="font-mono text-xs text-[#8A8A96] px-1 tabular-nums">${navLabel}</span>
                <button type="button" onclick="navigateProjectModal(1)" aria-label="Proyecto siguiente" class="btn-press px-3 py-1.5 rounded-full bg-[#141418] border border-white/15 text-xs font-mono text-[#C8C8D0] hover:text-white">Siguiente →</button>
            </div>
        </div>
    `;

    if (project.video || (project.reelUrl && project.poster)) {
        const mediaWidthClass = 'max-w-[270px] sm:max-w-[300px]';
        const isSilentVideo = Boolean(project.video && project.hasAudio === false);
        const mediaHtml = project.video
            ? `<div class="relative w-full ${mediaWidthClass} mx-auto rounded-[24px] overflow-hidden aspect-[9/16] bg-[#020203] border border-white/15">
                    <video id="modal-active-video" src="${project.video}" poster="${project.poster}" controls${isSilentVideo ? ' muted' : ''} autoplay loop playsinline class="w-full h-full object-cover bg-[#020203]"></video>
                    ${project.hasAudio ? `<button type="button" id="modal-unmute-btn" hidden onclick="unmuteModalVideo()" class="btn-press absolute top-3 left-3 px-3 py-1.5 rounded-full bg-black/85 backdrop-blur-sm border border-[#FF4D00]/70 text-white font-mono text-[11px] font-semibold inline-flex items-center gap-1.5"><span>Activar sonido</span></button>` : ''}
               </div>
               ${isSilentVideo ? `<p class="mt-2.5 w-full ${mediaWidthClass} px-3 py-1.5 rounded-full bg-[#141418] border border-white/15 font-mono text-[10px] text-[#C8C8D0] text-center">Vista previa silenciosa · Audio completo en Instagram</p>` : ''}`
            : `<a href="${project.reelUrl}" target="_blank" rel="noopener noreferrer" aria-label="Reproducir ${safeTitleAttr} en Instagram" class="group relative block w-full ${mediaWidthClass} mx-auto rounded-[24px] overflow-hidden aspect-[9/16] bg-[#020203] border border-white/15">
                    <img src="${project.poster}" alt="Vista previa de ${safeTitleAttr}" width="409" height="729" decoding="async" class="portfolio-media-zoom w-full h-full object-cover object-center">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/20"></div>
                    <div class="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
                        <span class="w-16 h-16 rounded-full bg-[#FF4D00] text-[#050505] shadow-2xl shadow-black/80 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                            ${svgIcon('play', 'w-7 h-7 ml-0.5 shrink-0')}
                        </span>
                        <span class="px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-sm border border-white/20 font-sans font-semibold text-xs text-white inline-flex items-center gap-1.5">
                            <span>Reproducir en Instagram</span>
                            ${svgIcon('arrow-up-right', 'w-3.5 h-3.5 text-[#FF4D00] shrink-0')}
                        </span>
                    </div>
                    <div class="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-mono text-[#C8C8D0]">
                        <span>@xdicitech</span>
                        <span>REEL 9:16</span>
                    </div>
               </a>`;

        content.innerHTML = `
            ${modalNavHtml}
            <div class="grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
                <div class="md:col-span-5 flex flex-col items-center">
                    ${mediaHtml}
                    ${project.reelUrl ? `
                        <a href="${project.reelUrl}" target="_blank" rel="noopener noreferrer" class="btn-press mt-3.5 w-full ${mediaWidthClass} py-3 px-4 rounded-full bg-[#141418] border border-white/15 text-white text-xs font-sans font-semibold flex items-center justify-center gap-2">
                            <svg viewBox="0 0 24 24" class="w-4 h-4 fill-none stroke-[#FF4D00] shrink-0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                            </svg>
                            <span>Ver en Instagram</span>
                            ${svgIcon('arrow-up-right', 'w-3.5 h-3.5 shrink-0')}
                        </a>
                    ` : ''}
                </div>

                <div class="md:col-span-7 flex flex-col justify-between space-y-5">
                    <div>
                        <span class="inline-block px-3 py-1 rounded-full bg-[#FF4D00]/15 border border-[#FF4D00]/45 text-[#FF6A26] font-mono text-xs mb-3">
                            ${project.badge}
                        </span>
                        <h2 id="project-modal-title" class="font-display font-bold text-2xl sm:text-3xl uppercase text-white leading-tight">${project.title}</h2>
                        <p class="text-sm text-[#C8C8D0] mt-2">${project.subtitle}</p>
                    </div>

                    <p class="text-sm text-[#F5F5F7] leading-relaxed pt-5 border-t border-white/15">${project.description}</p>

                    <div class="flex flex-wrap gap-2">
                        ${project.tech.map(t => `<span class="px-3 py-1.5 rounded-full bg-[#050505] text-[#F5F5F7] font-sans text-xs border border-white/15">${t}</span>`).join('')}
                    </div>

                    <div class="pt-5 border-t border-white/15 flex flex-wrap items-center justify-end gap-3">
                        ${shareBtnHtml}
                        <button type="button" onclick="copyProjectLink('${projectSlug}', this)" class="btn-press px-4 py-2.5 rounded-full bg-[#141418] border border-white/15 text-[#C8C8D0] hover:text-white text-xs font-display uppercase tracking-wider font-semibold">Copiar enlace</button>
                        <button type="button" onclick="closeProjectModal()" class="btn-press px-5 py-2.5 rounded-full bg-[#141418] border border-white/15 text-[#F5F5F7] text-xs font-display uppercase tracking-wider font-semibold">Cerrar</button>
                        <button type="button" onclick="requestSimilarProject('${project.id}')" class="btn-press cta-signature">
                            <span>Quiero algo así</span>
                            ${svgIcon('arrow-right', 'w-4 h-4 shrink-0')}
                        </button>
                    </div>
                </div>
            </div>
        `;
    } else {
        content.innerHTML = `
            ${modalNavHtml}
            <div class="space-y-4 max-w-2xl mx-auto">
                <div>
                    <span class="inline-block px-3 py-1 rounded-full bg-[#2563EB]/15 border border-[#2563EB]/45 text-[#93C5FD] font-mono text-xs mb-2">
                        ${project.badge}
                    </span>
                    <h2 id="project-modal-title" class="font-display font-bold text-xl sm:text-3xl uppercase text-white leading-tight">${project.title}</h2>
                    <p class="text-sm text-[#C8C8D0] mt-1.5">${project.subtitle}</p>
                </div>

                ${project.screenshot ? `
                    <div class="rounded-[20px] overflow-hidden border border-white/15 bg-[#020203]">
                        <img src="${project.screenshot}" alt="Captura de ${safeTitleAttr}" width="1024" height="640" decoding="async" class="w-full max-h-[240px] object-cover object-top">
                    </div>
                ` : ''}

                ${project.liveUrl ? `
                    <div class="p-3 rounded-[16px] bg-[#050505] border border-white/15 flex flex-wrap items-center justify-between gap-3">
                        <span class="text-xs font-sans text-[#C8C8D0] inline-flex items-center gap-2">
                            <span class="w-2 h-2 rounded-full bg-[#10B981] shrink-0"></span>
                            <span>Funcionando en vivo: ${project.liveDomain || project.liveUrl}</span>
                        </span>
                        <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-press px-4 py-2 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/50 text-[#93C5FD] font-sans text-xs font-semibold inline-flex items-center gap-1.5">
                            <span>Visitar página</span>
                            ${svgIcon('arrow-up-right', 'w-3.5 h-3.5 shrink-0')}
                        </a>
                    </div>
                ` : ''}

                <p class="text-sm text-[#F5F5F7] leading-relaxed pt-3 border-t border-white/15">${project.description}</p>

                <div class="flex flex-wrap gap-2">
                    ${project.tech.map(t => `<span class="px-3 py-1 rounded-full bg-[#050505] text-[#F5F5F7] font-sans text-xs border border-white/15">${t}</span>`).join('')}
                </div>

                <div class="pt-4 border-t border-white/15 flex flex-wrap justify-end gap-3">
                    ${shareBtnHtml}
                    <button type="button" onclick="copyProjectLink('${projectSlug}', this)" class="btn-press px-4 py-2.5 rounded-full bg-[#141418] border border-white/15 text-[#C8C8D0] hover:text-white text-xs font-display uppercase tracking-wider font-semibold">Copiar enlace</button>
                    <button type="button" onclick="closeProjectModal()" class="btn-press px-5 py-2.5 rounded-full bg-[#141418] border border-white/15 text-[#F5F5F7] text-xs font-display uppercase tracking-wider font-semibold">Cerrar</button>
                    <button type="button" onclick="requestSimilarProject('${project.id}')" class="btn-press cta-signature">
                        <span>Quiero algo así</span>
                        ${svgIcon('arrow-right', 'w-4 h-4 shrink-0')}
                    </button>
                </div>
            </div>
        `;
    }

    modal.setAttribute('aria-labelledby', 'project-modal-title');
    if (!modal.open && typeof modal.showModal === 'function') {
        modal.showModal();
    }
    initModalVideoPlayback(project);
    if (!options.skipUrlSync) {
        syncProjectUrlParam(projectSlug);
    }
    trackEvent('project_open', { project: projectSlug, category: project.category });
    window.updateFloatingCtaVisibility?.();
}

function stopModalMedia(modal) {
    if (!modal) return;
    const video = modal.querySelector('video');
    if (video) video.pause();
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;
    stopModalMedia(modal);
    activeModalProjectId = null;
    if (modal.open && typeof modal.close === 'function') modal.close();
    syncProjectUrlParam(null);
    window.updateFloatingCtaVisibility?.();
}

function initNativeDialogs() {
    const projectModal = document.getElementById('project-modal');
    if (projectModal) {
        projectModal.addEventListener('close', () => {
            stopModalMedia(projectModal);
            activeModalProjectId = null;
            syncProjectUrlParam(null);
            window.updateFloatingCtaVisibility?.();
        });
    }

    if (!('closedBy' in HTMLDialogElement.prototype)) {
        const outside = (e, dialog) => {
            const r = dialog.getBoundingClientRect();
            return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
            let pressedOutside = false;
            dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
            dialog.addEventListener('pointerup', (e) => {
                if (pressedOutside && outside(e, dialog)) dialog.close();
            });
        }
    }
}

let mobileMenuToken = 0;
let mobileMenuCloseTimer = null;
let mobileMenuPrevFocus = null;

function toggleMobileMenu(forceState) {
    const drawer = document.getElementById('mobile-menu');
    const btn = document.getElementById('mobile-menu-btn');
    if (!drawer) return;

    const isOpen = !drawer.hasAttribute('hidden') && drawer.classList.contains('is-open');
    const nextOpen = typeof forceState === 'boolean' ? forceState : !isOpen;
    if (nextOpen === isOpen) return;

    const token = ++mobileMenuToken;
    clearTimeout(mobileMenuCloseTimer);

    if (nextOpen) {
        mobileMenuPrevFocus = document.activeElement;
        drawer.removeAttribute('hidden');
        drawer.inert = false;
        void drawer.offsetHeight;
        drawer.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        if (btn) {
            btn.setAttribute('aria-expanded', 'true');
            btn.setAttribute('aria-label', 'Cerrar menú');
        }
        const firstLink = drawer.querySelector('a, button');
        if (firstLink && typeof firstLink.focus === 'function') {
            firstLink.focus({ preventScroll: true });
        }
    } else {
        const focusWasInside = drawer.contains(document.activeElement);
        drawer.classList.remove('is-open');
        drawer.inert = true;
        document.body.style.overflow = '';
        if (btn) {
            btn.setAttribute('aria-expanded', 'false');
            btn.setAttribute('aria-label', 'Abrir menú');
        }
        if (focusWasInside) {
            const restoreTarget = btn || mobileMenuPrevFocus;
            if (restoreTarget && typeof restoreTarget.focus === 'function') {
                restoreTarget.focus({ preventScroll: true });
            }
        }
        mobileMenuPrevFocus = null;
        mobileMenuCloseTimer = setTimeout(() => {
            if (token === mobileMenuToken && !drawer.classList.contains('is-open')) {
                drawer.setAttribute('hidden', '');
            }
        }, 160);
    }

    window.updateFloatingCtaVisibility?.();
}

// ==========================================================================
// 5. CUBERTO / AWWWARDS PILL INQUIRY -> CONVERSACIÓN NATURAL EN WHATSAPP
// ==========================================================================
let selectedTimeline = 'Esta semana';
let selectedBusinessType = '';
let sendQuoteTimer = null;

function toggleBusinessType(btnEl) {
    if (!btnEl) return;
    const value = btnEl.getAttribute('data-business') || '';
    const isAlreadySelected = btnEl.getAttribute('aria-pressed') === 'true';
    document.querySelectorAll('#inquiry-business-pills [data-business]').forEach(b => {
        b.setAttribute('aria-pressed', 'false');
    });
    if (isAlreadySelected) {
        selectedBusinessType = '';
    } else {
        selectedBusinessType = value;
        btnEl.setAttribute('aria-pressed', 'true');
    }
    updateWhatsAppPreviewAndLink();
}

function getSelectedServices() {
    const buttons = Array.from(document.querySelectorAll('#inquiry-service-pills [data-service]'));
    const active = buttons
        .filter(btn => btn.getAttribute('aria-pressed') === 'true')
        .map(btn => btn.getAttribute('data-service'));
    return active.length ? active : ['Asesoría para mi negocio'];
}

function setSelectedServices(serviceList) {
    const wanted = new Set(Array.isArray(serviceList) ? serviceList : [serviceList]);
    const buttons = document.querySelectorAll('#inquiry-service-pills [data-service]');
    buttons.forEach(btn => {
        const match = wanted.has(btn.getAttribute('data-service'));
        btn.setAttribute('aria-pressed', match ? 'true' : 'false');
    });
    updateWhatsAppPreviewAndLink();
}

function toggleInquiryService(btnEl) {
    if (!btnEl) return;
    const isPressed = btnEl.getAttribute('aria-pressed') === 'true';
    const allPressed = document.querySelectorAll('#inquiry-service-pills [aria-pressed="true"]');
    // Keep at least 1 pill selected so the inquiry always makes sense
    if (isPressed && allPressed.length <= 1) return;
    btnEl.setAttribute('aria-pressed', isPressed ? 'false' : 'true');
    updateWhatsAppPreviewAndLink();
}

function setInquiryTimeline(btnEl) {
    if (!btnEl) return;
    selectedTimeline = btnEl.getAttribute('data-timeline') || 'Esta semana';
    document.querySelectorAll('#inquiry-timeline-pills [role="radio"]').forEach(b => {
        const active = b === btnEl;
        b.setAttribute('aria-checked', active ? 'true' : 'false');
        b.setAttribute('tabindex', active ? '0' : '-1');
    });
    updateWhatsAppPreviewAndLink();
}

function initTimelineRadiogroupKeyboard() {
    const group = document.getElementById('inquiry-timeline-pills');
    if (!group) return;
    const radios = Array.from(group.querySelectorAll('[role="radio"]'));
    if (!radios.length) return;

    radios.forEach(r => {
        const checked = r.getAttribute('aria-checked') === 'true';
        r.setAttribute('tabindex', checked ? '0' : '-1');
    });

    group.addEventListener('keydown', (e) => {
        const key = e.key;
        if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(key)) return;
        const currentIndex = radios.indexOf(document.activeElement);
        if (currentIndex === -1) return;
        e.preventDefault();
        const delta = (key === 'ArrowRight' || key === 'ArrowDown') ? 1 : -1;
        const nextIndex = (currentIndex + delta + radios.length) % radios.length;
        const nextRadio = radios[nextIndex];
        setInquiryTimeline(nextRadio);
        nextRadio.focus();
    });
}

function selectServiceAndScroll(serviceName) {
    setSelectedServices([serviceName]);
    updateWhatsAppPreviewAndLink();
    const cotizador = document.getElementById('cotizador');
    if (cotizador) cotizador.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

function selectPlanAndScroll(services, presetNote) {
    setSelectedServices(services);
    const detailsInput = document.getElementById('quote-details');
    if (detailsInput && presetNote) {
        detailsInput.value = presetNote;
    }
    updateWhatsAppPreviewAndLink();
    trackEvent('plan_select', { services: Array.isArray(services) ? services.join(', ') : String(services) });
    const cotizador = document.getElementById('cotizador');
    if (cotizador) cotizador.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

function buildConversationalMessage() {
    const nameInput = document.getElementById('quote-name');
    const detailsInput = document.getElementById('quote-details');

    const name = (nameInput && nameInput.value.trim()) || '';
    const details = (detailsInput && detailsInput.value.trim()) || '';
    const services = getSelectedServices().join(', ');

    let msg = '';
    if (name && selectedBusinessType) {
        msg = `Hola Pedro, soy ${name} (${selectedBusinessType}). `;
    } else if (name) {
        msg = `Hola Pedro, soy ${name}. `;
    } else if (selectedBusinessType) {
        msg = `Hola Pedro, vi la web de xDiciTech (${selectedBusinessType}). `;
    } else {
        msg = `Hola Pedro, vi la web de xDiciTech. `;
    }

    msg += `Me interesa conversar sobre: ${services}`;
    if (selectedTimeline) {
        msg += ` (${selectedTimeline.toLowerCase()})`;
    }
    msg += `.`;

    if (details) {
        msg += `\n\nIdea: ${details}`;
    }

    return msg;
}

function updateWhatsAppPreviewAndLink() {
    const message = buildConversationalMessage();
    const preview = document.getElementById('whatsapp-message-preview');
    if (preview) {
        preview.textContent = message;
    }
    const link = document.getElementById('whatsapp-send-link');
    if (link) {
        link.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
    }
}

function sendQuoteViaWhatsApp(event) {
    updateWhatsAppPreviewAndLink();
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(buildConversationalMessage())}`;
    const btnLabel = document.getElementById('whatsapp-send-label');
    if (btnLabel) {
        clearTimeout(sendQuoteTimer);
        btnLabel.textContent = 'Abriendo WhatsApp...';
        sendQuoteTimer = setTimeout(() => {
            btnLabel.textContent = 'Conversar por WhatsApp';
        }, 1800);
    }
    trackEvent('whatsapp_quote_click', {
        services: getSelectedServices().join(', '),
        business_type: selectedBusinessType || 'no_especificado',
        timeline: selectedTimeline
    });
    if (!event) {
        const link = document.getElementById('whatsapp-send-link');
        if (link) {
            link.click();
        } else {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    }
}

function sendDirectWhatsApp(locationLabel = 'direct') {
    trackEvent('whatsapp_direct_click', { location: locationLabel });
    const msg = encodeURIComponent('Hola Pedro, vi los trabajos de xDiciTech y me gustaría conversar sobre una idea para mi negocio.');
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${msg}`, '_blank', 'noopener,noreferrer');
}

// ==========================================================================
// 6. INICIALIZACIÓN
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    captureUtmParams();
    initNativeDialogs();
    initTimelineRadiogroupKeyboard();
    renderDualMarquee();
    updateFilterCounts();
    renderPortfolio('all');

    const nameInput = document.getElementById('quote-name');
    const detailsInput = document.getElementById('quote-details');
    if (nameInput) nameInput.addEventListener('input', updateWhatsAppPreviewAndLink);
    if (detailsInput) detailsInput.addEventListener('input', updateWhatsAppPreviewAndLink);
    updateWhatsAppPreviewAndLink();

    window.observeRevealElements?.();
    window.initHeroMagnet?.();
    window.initDualMarqueeScroll?.();
    window.initAboutScrubText?.();
    window.initStickyStackCards?.();
    window.initScrollProgress?.();
    window.initScrollFloatingCta?.();

    const params = new URLSearchParams(window.location.search);
    const deepKey = params.get('proyecto') || params.get('p');
    if (deepKey) {
        const match = findProjectByKey(deepKey);
        if (match) {
            const sec = document.getElementById('proyectos');
            if (sec) sec.scrollIntoView({ behavior: 'auto' });
            openProjectModal(match.id);
        }
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        toggleMobileMenu(false);
        return;
    }
    const modal = document.getElementById('project-modal');
    if (modal && modal.open) {
        const tag = document.activeElement && document.activeElement.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            navigateProjectModal(-1);
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            navigateProjectModal(1);
        }
    }
});

window.prefersReducedMotion = prefersReducedMotion;
window.renderPortfolio = renderPortfolio;
window.filterPortfolio = filterPortfolio;
window.onCardVideoPointerEnter = onCardVideoPointerEnter;
window.onCardVideoPointerLeave = onCardVideoPointerLeave;
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
window.navigateProjectModal = navigateProjectModal;
window.requestSimilarProject = requestSimilarProject;
window.shareProjectLink = shareProjectLink;
window.unmuteModalVideo = unmuteModalVideo;
window.copyProjectLink = copyProjectLink;
window.trackEvent = trackEvent;
window.toggleMobileMenu = toggleMobileMenu;
window.toggleBusinessType = toggleBusinessType;
window.toggleInquiryService = toggleInquiryService;
window.setInquiryTimeline = setInquiryTimeline;
window.selectServiceAndScroll = selectServiceAndScroll;
window.selectPlanAndScroll = selectPlanAndScroll;
window.sendQuoteViaWhatsApp = sendQuoteViaWhatsApp;
window.sendDirectWhatsApp = sendDirectWhatsApp;
