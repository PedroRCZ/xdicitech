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

// ==========================================================================
// 1. PORTFOLIO DATA (LENGUAJE CLARO, COMERCIAL Y CERCANO)
// ==========================================================================
const portfolioProjects = [
    {
        id: 'p_veo',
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
        poster: 'videos/veo_videos_imposibles.jpg',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DQwlkVujSMD/'
    },
    {
        id: 'p2',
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
        poster: 'videos/stranger_things_machala.jpg',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DRh56HCjPyJ/'
    },
    {
        id: 'p1',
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
        screenshot: 'images/projects/vuelve-hero.png',
        liveUrl: 'https://vuelv.web.app/landing',
        liveDomain: 'vuelv.web.app/landing',
        tech: ['Clientes Frecuentes', 'Código QR', 'Google Wallet', 'Tarjetas de Regalo'],
        inquiryPills: ['Página web'],
        accent: 'cobalt'
    },
    {
        id: 'p_spaceprint',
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
        screenshot: 'images/projects/spaceprint3d-hero.png',
        liveUrl: 'https://spaceprint3d.run.place/',
        liveDomain: 'spaceprint3d.run.place',
        tech: ['Catálogo Online', 'Pedidos a WhatsApp', 'Visor 3D', 'Autoadministrable'],
        inquiryPills: ['Catálogo a WhatsApp', 'Página web'],
        accent: 'cobalt'
    },
    {
        id: 'p_spartan',
        category: 'design',
        categoryLabel: 'ANIMACIÓN 3D · ESTÉTICA ESPACIAL',
        badge: 'Escena 3D y Sonido',
        title: 'Cinemática 3D "Spartan Resting"',
        subtitle: 'Personaje espacial renderizado en 3D con iluminación realista, reflejos en el casco y diseño sonoro envolvente.',
        description: 'Pieza de animación 3D creada para mostrar el nivel de detalle, iluminación y atmósfera espacial que podemos llevar a la presentación de un producto, logotipo o campaña especial de tu marca.',
        highlights: [
            'Acabado 3D detallado con reflejos de luz naturales sobre materiales',
            'Movimiento de cámara suave con estética de cine y ciencia ficción',
            'Sonido envolvente que refuerza la personalidad de la marca'
        ],
        tech: ['Animación 3D', 'Iluminación de Estudio', 'Diseño Sonoro', 'Estética Sci-Fi'],
        inquiryPills: ['Animación 3D'],
        accent: 'signal',
        video: 'videos/spartan_halo_render.mp4',
        poster: 'videos/spartan_halo_render.jpg',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DbHoou8OMe9/'
    }
];

// ==========================================================================
// 2. DUAL COUNTER-SCROLLING MARQUEE (REAL MEDIA TILES)
// ==========================================================================
function renderDualMarquee() {
    const row1 = document.getElementById('marquee-row-1');
    const row2 = document.getElementById('marquee-row-2');
    if (!row1 || !row2) return;

    const baseTiles = [
        { id: 'p_veo', img: 'videos/veo_videos_imposibles.jpg', label: 'Comercial Videos Imposibles' },
        { id: 'p1', img: 'images/projects/vuelve-hero.png', label: 'Vuelve Tarjetas Digitales' },
        { id: 'p2', img: 'videos/stranger_things_machala.jpg', label: 'Machala Upside Down' },
        { id: 'p_spaceprint', img: 'images/projects/spaceprint3d-hero.png', label: 'Space Print 3D Tienda Online' },
        { id: 'p_spartan', img: 'videos/spartan_halo_render.jpg', label: 'Cinemática 3D Spartan' }
    ];

    const row1Items = [...baseTiles, ...baseTiles, ...baseTiles];
    const row2Items = [...baseTiles.slice().reverse(), ...baseTiles.slice().reverse(), ...baseTiles.slice().reverse()];

    const buildTile = (item) => `
        <button type="button" onclick="openProjectModal('${item.id}')" aria-label="Ver proyecto ${item.label}" class="marquee-tile group">
            <img src="${item.img}" alt="${item.label}" loading="lazy">
        </button>
    `;

    row1.innerHTML = row1Items.map(buildTile).join('');
    row2.innerHTML = row2Items.map(buildTile).join('');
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

        const primaryVisual = p.video ? `
            <div role="button" tabindex="0" onclick="openProjectModal('${p.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openProjectModal('${p.id}');}" aria-label="Ver video ${safeTitle}" class="stack-media-tile relative aspect-[16/10] lg:h-full cursor-pointer">
                <video src="${p.video}" poster="${p.poster}" loop muted playsinline preload="none"
                    onpointerenter="onCardVideoPointerEnter(this, event)" onpointerleave="onCardVideoPointerLeave(this)"
                    class="portfolio-media-zoom w-full h-full object-cover"></video>
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none"></div>
                <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <span class="px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-sm border border-white/20 font-sans font-semibold text-xs text-white inline-flex items-center gap-1.5">
                        <i class="ph-fill ph-play text-[#FF4D00]" aria-hidden="true"></i>
                        <span>Ver video</span>
                    </span>
                    <span class="px-2.5 py-1 rounded-full bg-black/75 font-mono text-[10px] text-[#C8C8D0]">VIDEO</span>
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
                    <i class="ph-bold ph-arrow-up-right text-xs text-[#60A5FA]" aria-hidden="true"></i>
                </div>
                <div class="relative flex-1 overflow-hidden bg-[#020203]">
                    <img src="${p.screenshot}" alt="Vista previa de ${safeTitle}" loading="lazy" class="portfolio-media-zoom w-full h-full object-cover object-top">
                </div>
            </div>
        `;

        const actionBtn = p.liveUrl ? `
            <div class="flex flex-wrap items-center gap-2 shrink-0">
                <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-press cta-outline-pill">
                    <span>Visitar web</span>
                    <i class="ph-bold ph-arrow-up-right text-sm" aria-hidden="true"></i>
                </a>
                <button type="button" onclick="openProjectModal('${p.id}')" class="btn-press px-4 py-2.5 rounded-full bg-[#FF4D00] text-[#050505] font-display font-semibold text-xs sm:text-sm uppercase tracking-wider">
                    Detalle
                </button>
            </div>
        ` : `
            <button type="button" onclick="openProjectModal('${p.id}')" class="btn-press cta-outline-pill shrink-0">
                <span>Ver video</span>
                <i class="ph-bold ph-play text-[#FF4D00] text-sm" aria-hidden="true"></i>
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
                                            <i class="ph-bold ph-check text-[#FF4D00] mt-0.5 shrink-0" aria-hidden="true"></i>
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
}

// ==========================================================================
// 4. MODAL NATIVO (<dialog>) & MENÚ MÓVIL
// ==========================================================================
function openProjectModal(projectId) {
    const project = portfolioProjects.find(p => p.id === projectId);
    if (!project) return;

    const content = document.getElementById('project-modal-content');
    const modal = document.getElementById('project-modal');
    if (!content || !modal) return;

    const safeTitle = project.title.replace(/'/g, '');
    const pillsJson = JSON.stringify(project.inquiryPills || ['Video comercial']).replace(/"/g, "'");

    if (project.video) {
        content.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
                <div class="md:col-span-5 flex flex-col items-center">
                    <div class="w-full max-w-[270px] sm:max-w-[300px] mx-auto rounded-[24px] overflow-hidden aspect-[9/16] bg-[#020203] border border-white/15">
                        <video src="${project.video}" poster="${project.poster}" controls autoplay loop playsinline class="w-full h-full object-cover bg-[#020203]"></video>
                    </div>
                    ${project.reelUrl ? `
                        <a href="${project.reelUrl}" target="_blank" rel="noopener noreferrer" class="btn-press mt-3.5 w-full max-w-[270px] sm:max-w-[300px] py-3 px-4 rounded-full bg-[#141418] border border-white/15 text-white text-xs font-sans font-semibold flex items-center justify-center gap-2">
                            <svg viewBox="0 0 24 24" class="w-4 h-4 fill-none stroke-[#FF4D00] shrink-0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                            </svg>
                            <span>Ver en Instagram</span>
                            <i class="ph-bold ph-arrow-up-right text-xs" aria-hidden="true"></i>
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
                        <button type="button" onclick="closeProjectModal()" class="btn-press px-5 py-2.5 rounded-full bg-[#141418] border border-white/15 text-[#F5F5F7] text-xs font-display uppercase tracking-wider font-semibold">Cerrar</button>
                        <button type="button" onclick="closeProjectModal(); selectPlanAndScroll(${pillsJson}, 'Me gustó ${safeTitle} y quiero algo similar para mi negocio.');" class="btn-press cta-signature">
                            <span>Quiero algo así</span>
                            <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    } else {
        content.innerHTML = `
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
                        <img src="${project.screenshot}" alt="Captura de ${project.title.replace(/"/g, '&quot;')}" class="w-full max-h-[240px] object-cover object-top">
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
                            <i class="ph-bold ph-arrow-up-right" aria-hidden="true"></i>
                        </a>
                    </div>
                ` : ''}

                <p class="text-sm text-[#F5F5F7] leading-relaxed pt-3 border-t border-white/15">${project.description}</p>

                <div class="flex flex-wrap gap-2">
                    ${project.tech.map(t => `<span class="px-3 py-1 rounded-full bg-[#050505] text-[#F5F5F7] font-sans text-xs border border-white/15">${t}</span>`).join('')}
                </div>

                <div class="pt-4 border-t border-white/15 flex flex-wrap justify-end gap-3">
                    <button type="button" onclick="closeProjectModal()" class="btn-press px-5 py-2.5 rounded-full bg-[#141418] border border-white/15 text-[#F5F5F7] text-xs font-display uppercase tracking-wider font-semibold">Cerrar</button>
                    <button type="button" onclick="closeProjectModal(); selectPlanAndScroll(${pillsJson}, 'Me gustó ${safeTitle} y quiero algo similar para mi negocio.');" class="btn-press cta-signature">
                        <span>Quiero algo así</span>
                        <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        `;
    }

    modal.setAttribute('aria-labelledby', 'project-modal-title');
    if (!modal.open && typeof modal.showModal === 'function') {
        modal.showModal();
    }
    window.updateFloatingCtaVisibility?.();
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;
    const video = modal.querySelector('video');
    if (video) video.pause();
    if (modal.open && typeof modal.close === 'function') modal.close();
    window.updateFloatingCtaVisibility?.();
}

function initNativeDialogs() {
    const projectModal = document.getElementById('project-modal');
    if (projectModal) {
        projectModal.addEventListener('close', () => {
            const video = projectModal.querySelector('video');
            if (video) video.pause();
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

function toggleMobileMenu(forceState) {
    const drawer = document.getElementById('mobile-menu');
    const btn = document.getElementById('mobile-menu-btn');
    if (!drawer) return;

    const isOpen = !drawer.hasAttribute('hidden') && drawer.classList.contains('is-open');
    const nextOpen = typeof forceState === 'boolean' ? forceState : !isOpen;
    const token = ++mobileMenuToken;
    clearTimeout(mobileMenuCloseTimer);

    if (nextOpen) {
        drawer.removeAttribute('hidden');
        drawer.inert = false;
        void drawer.offsetHeight;
        drawer.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        if (btn) {
            btn.setAttribute('aria-expanded', 'true');
            btn.setAttribute('aria-label', 'Cerrar menú');
        }
    } else {
        drawer.classList.remove('is-open');
        drawer.inert = true;
        document.body.style.overflow = '';
        if (btn) {
            btn.setAttribute('aria-expanded', 'false');
            btn.setAttribute('aria-label', 'Abrir menú');
        }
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
let sendQuoteTimer = null;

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
}

function toggleInquiryService(btnEl) {
    if (!btnEl) return;
    const isPressed = btnEl.getAttribute('aria-pressed') === 'true';
    const allPressed = document.querySelectorAll('#inquiry-service-pills [aria-pressed="true"]');
    // Keep at least 1 pill selected so the inquiry always makes sense
    if (isPressed && allPressed.length <= 1) return;
    btnEl.setAttribute('aria-pressed', isPressed ? 'false' : 'true');
}

function setInquiryTimeline(btnEl) {
    if (!btnEl) return;
    selectedTimeline = btnEl.getAttribute('data-timeline') || 'Esta semana';
    document.querySelectorAll('#inquiry-timeline-pills [role="radio"]').forEach(b => {
        b.setAttribute('aria-checked', b === btnEl ? 'true' : 'false');
    });
}

function selectServiceAndScroll(serviceName) {
    setSelectedServices([serviceName]);
    const cotizador = document.getElementById('cotizador');
    if (cotizador) cotizador.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

function selectPlanAndScroll(services, presetNote) {
    setSelectedServices(services);
    const detailsInput = document.getElementById('quote-details');
    if (detailsInput && presetNote) {
        detailsInput.value = presetNote;
    }
    const cotizador = document.getElementById('cotizador');
    if (cotizador) cotizador.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

function buildConversationalMessage() {
    const nameInput = document.getElementById('quote-name');
    const detailsInput = document.getElementById('quote-details');

    const name = (nameInput && nameInput.value.trim()) || '';
    const details = (detailsInput && detailsInput.value.trim()) || '';
    const services = getSelectedServices().join(', ');

    let msg = name
        ? `Hola Pedro, soy ${name}. `
        : `Hola Pedro, vi la web de xDiciTech. `;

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

function sendQuoteViaWhatsApp() {
    const text = encodeURIComponent(buildConversationalMessage());
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${text}`;
    const btnLabel = document.getElementById('whatsapp-send-label');
    if (btnLabel) {
        clearTimeout(sendQuoteTimer);
        btnLabel.textContent = 'Abriendo WhatsApp...';
        sendQuoteTimer = setTimeout(() => {
            btnLabel.textContent = 'Conversar por WhatsApp';
        }, 1800);
    }
    window.open(url, '_blank', 'noopener,noreferrer');
}

function sendDirectWhatsApp() {
    const msg = encodeURIComponent('Hola Pedro, vi los trabajos de xDiciTech y me gustaría conversar sobre una idea para mi negocio.');
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${msg}`, '_blank', 'noopener,noreferrer');
}

// ==========================================================================
// 6. INICIALIZACIÓN
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initNativeDialogs();
    renderDualMarquee();
    updateFilterCounts();
    renderPortfolio('all');

    window.observeRevealElements?.();
    window.initHeroMagnet?.();
    window.initDualMarqueeScroll?.();
    window.initAboutScrubText?.();
    window.initStickyStackCards?.();
    window.initScrollProgress?.();
    window.initScrollFloatingCta?.();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggleMobileMenu(false);
});

window.prefersReducedMotion = prefersReducedMotion;
window.renderPortfolio = renderPortfolio;
window.filterPortfolio = filterPortfolio;
window.onCardVideoPointerEnter = onCardVideoPointerEnter;
window.onCardVideoPointerLeave = onCardVideoPointerLeave;
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
window.toggleMobileMenu = toggleMobileMenu;
window.toggleInquiryService = toggleInquiryService;
window.setInquiryTimeline = setInquiryTimeline;
window.selectServiceAndScroll = selectServiceAndScroll;
window.selectPlanAndScroll = selectPlanAndScroll;
window.sendQuoteViaWhatsApp = sendQuoteViaWhatsApp;
window.sendDirectWhatsApp = sendDirectWhatsApp;
