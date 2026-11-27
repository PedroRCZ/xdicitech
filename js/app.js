/**
 * ==========================================================================
 * xDiciTech - Lógica de Aplicación, Portafolio Multimedia & Cotizador WhatsApp
 * Archivo: js/app.js
 * ==========================================================================
 */

const WHATSAPP_PHONE = "593998985649";

// ==========================================================================
// 1. REELS DESTACADOS DEL HERO MONITOR
// ==========================================================================
const heroReels = {
    machala: {
        title: 'Intervención Machala Upside Down',
        meta: 'VFX + IA Generativa · @xdicitech',
        video: 'videos/stranger_things_machala.mp4',
        poster: 'videos/stranger_things_machala.jpg',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DRh56HCjPyJ/'
    },
    veo: {
        title: 'Comercial "Videos Imposibles"',
        meta: 'Google Veo 3.1 + After Effects',
        video: 'videos/veo_videos_imposibles.mp4',
        poster: 'videos/veo_videos_imposibles.jpg',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DQwlkVujSMD/'
    },
    spartan: {
        title: 'Cinemática 3D Spartan Resting',
        meta: 'Render Fotorrealista + Sound Design',
        video: 'videos/spartan_halo_render.mp4',
        poster: 'videos/spartan_halo_render.jpg',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DbHoou8OMe9/'
    }
};

function switchHeroReel(key) {
    const reel = heroReels[key];
    if (!reel) return;

    const videoEl = document.getElementById('hero-reel-video');
    const titleEl = document.getElementById('hero-reel-title');
    const metaEl = document.getElementById('hero-reel-meta');
    const linkEl = document.getElementById('hero-reel-link');

    if (videoEl) {
        const wasMuted = videoEl.muted;
        videoEl.src = reel.video;
        videoEl.poster = reel.poster;
        videoEl.muted = wasMuted;
        videoEl.play().catch(() => {});
    }
    if (titleEl) titleEl.textContent = reel.title;
    if (metaEl) metaEl.textContent = reel.meta;
    if (linkEl) linkEl.href = reel.reelUrl;

    Object.keys(heroReels).forEach(k => {
        const tabBtn = document.getElementById(`hero-reel-tab-${k}`);
        if (!tabBtn) return;
        const active = k === key;
        tabBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
        tabBtn.className = active
            ? 'btn-press px-3 py-1.5 rounded-lg text-xs font-medium bg-white/10 text-white border border-white/15 transition-colors'
            : 'btn-press px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white border border-transparent transition-colors';
    });
}

function toggleHeroMute() {
    const videoEl = document.getElementById('hero-reel-video');
    const iconEl = document.getElementById('hero-mute-icon');
    const labelEl = document.getElementById('hero-mute-label');
    if (!videoEl) return;

    videoEl.muted = !videoEl.muted;
    if (iconEl) {
        iconEl.className = videoEl.muted ? 'ph-bold ph-speaker-slash text-sm' : 'ph-bold ph-speaker-high text-sm';
    }
    if (labelEl) {
        labelEl.textContent = videoEl.muted ? 'Activar audio' : 'Silenciar';
    }
}

// ==========================================================================
// 2. PORTAFOLIO MULTIMEDIA (DATOS VERIFICADOS)
// ==========================================================================
const portfolioProjects = [
    {
        id: 'p_veo',
        category: 'design',
        categoryLabel: 'Video IA & Motion',
        badge: 'Google Veo 3.1',
        title: 'Comercial "Videos Imposibles"',
        subtitle: 'Producción publicitaria cinematográfica sin rodaje físico.',
        description: 'Escena comercial en convertible acelerando por el desierto con física e iluminación realista generada con Google Veo 3.1 y postproducción en After Effects. Demuestra cómo marcas locales pueden acceder a anuncios de alto impacto a una fracción del costo de rodaje tradicional.',
        tech: ['Google Veo 3.1', 'After Effects', 'Color Grading', 'Reels 9:16'],
        accent: 'amber',
        icon: 'ph-video-camera',
        video: 'videos/veo_videos_imposibles.mp4',
        poster: 'videos/veo_videos_imposibles.jpg',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DQwlkVujSMD/'
    },
    {
        id: 'p2',
        category: 'design',
        categoryLabel: 'Video IA & Motion',
        badge: 'VFX & IA Generativa',
        title: 'Intervención "Machala Upside Down"',
        subtitle: 'Stranger Things x Machala: composición digital y alcance viral.',
        description: 'Pieza audiovisual ambientada en el monumento icónico de Machala con banderas de Ecuador y El Oro bajo tormenta roja y VFX de Stranger Things. Diseñada para detener el scroll y posicionar conversación orgánica local.',
        tech: ['IA Generativa', 'After Effects', 'Composición VFX', 'Guion Visual'],
        accent: 'amber',
        icon: 'ph-film-strip',
        video: 'videos/stranger_things_machala.mp4',
        poster: 'videos/stranger_things_machala.jpg',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DRh56HCjPyJ/'
    },
    {
        id: 'p_spartan',
        category: 'design',
        categoryLabel: 'Video IA & Motion',
        badge: 'CGI & Render 3D',
        title: 'Cinemática 3D "Spartan Resting"',
        subtitle: 'Render fotorrealista y diseño sonoro inmersivo.',
        description: 'Composición cinemática 3D con iluminación solar natural, reflejos en visor dorado y diseño sonoro envolvente. Muestra precisión técnica en shaders, profundidad de campo y dirección artística.',
        tech: ['Blender / 3D', 'VFX', 'Iluminación CGI', 'Sound Design'],
        accent: 'amber',
        icon: 'ph-cube',
        video: 'videos/spartan_halo_render.mp4',
        poster: 'videos/spartan_halo_render.jpg',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DbHoou8OMe9/'
    },
    {
        id: 'p1',
        category: 'web',
        categoryLabel: 'Desarrollo Web',
        badge: 'PWA & Full-Stack',
        title: 'Fidelización & Tarjetas Digitales QR',
        subtitle: 'Aplicación web progresiva para comercios locales en Ecuador.',
        description: 'Plataforma sin descargas donde los clientes acumulan sellos o puntos escaneando un código QR en el local, con panel administrativo en tiempo real en Firebase y recordatorios automatizados por WhatsApp.',
        tech: ['HTML5 / JS', 'Firebase Cloud', 'Escáner QR', 'PWA Mobile'],
        accent: 'cobalt',
        icon: 'ph-qr-code'
    },
    {
        id: 'p4',
        category: 'web',
        categoryLabel: 'Desarrollo Web',
        badge: 'E-Commerce & WhatsApp',
        title: 'Catálogo Interactivo con Pedido Directo',
        subtitle: 'Ventas rápidas sin comisiones para tiendas y restaurantes.',
        description: 'Web autogestionable diseñada para navegación móvil: el cliente filtra productos, arma su pedido con cálculo exacto y envía la orden estructurada directo al WhatsApp del negocio en un toque.',
        tech: ['Tailwind CSS', 'JavaScript', 'WhatsApp API', 'SEO Local'],
        accent: 'cobalt',
        icon: 'ph-shopping-bag-open'
    },
    {
        id: 'p5',
        category: 'design',
        categoryLabel: 'Branding & Estrategia',
        badge: 'Identidad & Método',
        title: 'Arquitectura de Marca "x-Di-Ci-Tech"',
        subtitle: 'Metodología estratégica: Innovación, Diseño, Ciencia y Tecnología.',
        description: 'Construcción de identidad corporativa y posicionamiento comercial estructurado sobre cuatro ejes medibles: diferenciación visual, comunicación persuasiva, análisis psicológico y ejecución tecnológica.',
        tech: ['Branding Pro', 'Identidad Visual', 'Estrategia B2B', 'Copywriting'],
        accent: 'amber',
        icon: 'ph-bezier-curve',
        reelUrl: 'https://www.instagram.com/xdicitech/p/DP5Pr4bjf8Y/'
    },
    {
        id: 'p3',
        category: 'iot',
        categoryLabel: 'Ingeniería IoT',
        badge: 'Hardware + Web IoT',
        title: 'Telemetría & Control Remoto con ESP32',
        subtitle: 'Automatización de locales y alertas ambientales en tiempo real.',
        description: 'Integración de microcontroladores ESP32, sensores ambientales y relés de potencia vinculados a un panel web seguro. Controla iluminación o recibe alertas térmicas de cuartos fríos directo en WhatsApp.',
        tech: ['ESP32 / C++', 'Sensores IoT', 'Relés de Potencia', 'Dashboard Web'],
        accent: 'emerald',
        icon: 'ph-cpu'
    },
    {
        id: 'p6',
        category: 'iot',
        categoryLabel: 'Ingeniería IoT',
        badge: 'Seguridad & Accesos',
        title: 'Control de Acceso y Alertas de Apertura',
        subtitle: 'Monitoreo físico para oficinas, bodegas y locales comerciales.',
        description: 'Sistema electrónico a medida con sensores de puerta, alarma local disuasiva y registro de eventos en la nube para supervisión fuera de horario laboral.',
        tech: ['Electrónica Digital', 'Microcontroladores', 'Sensores', 'Alertas Cloud'],
        accent: 'emerald',
        icon: 'ph-shield-check'
    }
];

function renderPortfolio(filter = 'all') {
    const grid = document.getElementById('portfolio-grid');
    if (!grid) return;

    const filtered = filter === 'all'
        ? portfolioProjects
        : portfolioProjects.filter(p => p.category === filter);

    const accentBadges = {
        amber: 'text-orange-300 bg-orange-500/10 border-orange-500/25',
        cobalt: 'text-blue-300 bg-blue-500/10 border-blue-500/25',
        emerald: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25'
    };

    grid.innerHTML = filtered.map((p, idx) => {
        const badgeStyle = accentBadges[p.accent] || accentBadges.cobalt;
        const delayMs = Math.min(idx * 50, 250);

        const mediaBlock = p.video ? `
            <div class="relative rounded-xl overflow-hidden aspect-video bg-[#06090E] mb-5 group/vid">
                <video src="${p.video}" poster="${p.poster}" loop muted playsinline preload="metadata"
                    onmouseover="this.play().catch(()=>{})" onmouseout="this.pause()"
                    class="w-full h-full object-cover"></video>
                <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none"></div>
                <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span class="px-2.5 py-1 rounded-md bg-black/70 text-[11px] font-mono text-slate-200 flex items-center gap-1.5">
                        <i class="ph-fill ph-play-circle text-orange-400 text-sm"></i>
                        <span>Reproducir reel</span>
                    </span>
                </div>
            </div>
        ` : '';

        return `
            <article class="studio-surface studio-card-interactive rounded-2xl p-6 flex flex-col justify-between" data-reveal style="--delay: ${delayMs}ms;">
                <div>
                    <div class="flex items-center justify-between gap-3 mb-4">
                        <span class="px-3 py-1 rounded-full font-mono text-[11px] border ${badgeStyle}">
                            ${p.badge}
                        </span>
                        <span class="text-slate-400" aria-hidden="true">
                            <i class="ph-duotone ${p.icon} text-xl"></i>
                        </span>
                    </div>

                    ${mediaBlock}

                    <h3 class="font-display font-bold text-xl text-slate-50 leading-snug mb-2">
                        ${p.title}
                    </h3>
                    <p class="text-sm text-slate-300 leading-relaxed mb-5">
                        ${p.subtitle}
                    </p>
                </div>

                <div class="pt-4 border-t border-white/[0.08]">
                    <div class="flex flex-wrap gap-2 mb-4">
                        ${p.tech.map(t => `<span class="px-2.5 py-1 rounded-md bg-[#06090E] text-slate-300 font-mono text-[11px]">${t}</span>`).join('')}
                    </div>
                    <button type="button" onclick="openProjectModal('${p.id}')" class="btn-press w-full py-2.5 px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-sm font-medium text-white flex items-center justify-between">
                        <span>${p.video ? 'Ver video y ficha técnica' : 'Ver detalle técnico'}</span>
                        <i class="ph-bold ph-arrow-up-right text-slate-300"></i>
                    </button>
                </div>
            </article>
        `;
    }).join('');

    if (typeof window.observeRevealElements === 'function') {
        window.observeRevealElements();
    }
}

function filterPortfolio(category) {
    const buttons = ['all', 'design', 'web', 'iot'];
    buttons.forEach(b => {
        const el = document.getElementById(`filter-${b}`);
        if (!el) return;
        const active = b === category;
        el.setAttribute('aria-pressed', active ? 'true' : 'false');
        el.className = active
            ? 'btn-press px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm bg-white text-[#090C12] transition-colors'
            : 'btn-press px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm bg-[#101521] text-slate-300 hover:text-white border border-white/10 transition-colors';
    });
    renderPortfolio(category);
}

// ==========================================================================
// 3. MODALES ACCESIBLES (PORTAFOLIO & BIO IG)
// ==========================================================================
let lastFocusedElement = null;

function openProjectModal(projectId) {
    const project = portfolioProjects.find(p => p.id === projectId);
    if (!project) return;

    const content = document.getElementById('project-modal-content');
    const modal = document.getElementById('project-modal');
    if (!content || !modal) return;

    lastFocusedElement = document.activeElement;

    if (project.video) {
        content.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div class="md:col-span-5 flex flex-col items-center">
                    <div class="w-full max-w-[270px] sm:max-w-[300px] mx-auto rounded-2xl overflow-hidden aspect-[9/16] bg-black border border-white/10 shadow-2xl">
                        <video src="${project.video}" poster="${project.poster}" controls autoplay loop playsinline class="w-full h-full object-cover bg-black"></video>
                    </div>
                    ${project.reelUrl ? `
                        <a href="${project.reelUrl}" target="_blank" rel="noopener noreferrer" class="btn-press mt-3.5 w-full max-w-[270px] sm:max-w-[300px] py-2.5 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-white text-xs font-medium flex items-center justify-center gap-2">
                            <i class="ph-fill ph-instagram-logo text-base text-orange-400"></i>
                            <span>Abrir Reel en @xdicitech</span>
                            <i class="ph-bold ph-arrow-up-right text-xs"></i>
                        </a>
                    ` : ''}
                </div>

                <div class="md:col-span-7 flex flex-col justify-between space-y-5">
                    <div>
                        <span class="inline-block px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/25 text-orange-300 font-mono text-xs mb-3">
                            ${project.badge}
                        </span>
                        <h3 class="font-display font-bold text-2xl sm:text-3xl text-white leading-tight">${project.title}</h3>
                        <p class="text-sm text-slate-300 mt-1.5">${project.subtitle}</p>

                        <p class="text-sm text-slate-200 leading-relaxed mt-5 pt-5 border-t border-white/10">
                            ${project.description}
                        </p>

                        <div class="mt-5">
                            <span class="font-mono text-[11px] uppercase tracking-wider text-slate-400 block mb-2.5">Tecnologías aplicadas</span>
                            <div class="flex flex-wrap gap-2">
                                ${project.tech.map(t => `<span class="px-3 py-1.5 rounded-lg bg-[#06090E] text-slate-200 font-mono text-xs border border-white/10">${t}</span>`).join('')}
                            </div>
                        </div>
                    </div>

                    <div class="pt-5 border-t border-white/10 flex flex-wrap items-center justify-end gap-3">
                        <button type="button" onclick="closeProjectModal()" class="btn-press px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-200 text-sm font-medium">Cerrar</button>
                        <button type="button" onclick="closeProjectModal(); selectPlanAndScroll('Video IA & Motion Graphics', 'Me interesa un proyecto similar a: ${project.title.replace(/'/g, '')}');" class="btn-press px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm flex items-center gap-2">
                            <span>Cotizar algo similar</span>
                            <i class="ph-bold ph-arrow-right"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    } else {
        const areaMap = {
            web: 'Desarrollo Web & Sistemas',
            design: 'Video IA & Motion Graphics',
            iot: 'Electrónica & Automatización IoT'
        };
        const targetArea = areaMap[project.category] || 'Desarrollo Web & Sistemas';

        content.innerHTML = `
            <div class="space-y-5 max-w-2xl mx-auto">
                <div>
                    <span class="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 font-mono text-xs mb-3">
                        ${project.badge}
                    </span>
                    <h3 class="font-display font-bold text-2xl sm:text-3xl text-white leading-tight">${project.title}</h3>
                    <p class="text-sm text-slate-300 mt-1.5">${project.subtitle}</p>
                </div>

                ${project.reelUrl ? `
                    <div class="p-3.5 rounded-xl bg-[#06090E] border border-white/10 flex items-center justify-between gap-3">
                        <span class="text-xs font-mono text-slate-300 flex items-center gap-2">
                            <i class="ph-fill ph-instagram-logo text-orange-400 text-lg"></i>
                            Publicado en @xdicitech
                        </span>
                        <a href="${project.reelUrl}" target="_blank" rel="noopener noreferrer" class="btn-press px-3 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.15] text-white font-mono text-xs flex items-center gap-1.5">
                            <span>Ver publicación</span>
                            <i class="ph-bold ph-arrow-up-right"></i>
                        </a>
                    </div>
                ` : ''}

                <p class="text-sm text-slate-200 leading-relaxed pt-4 border-t border-white/10">
                    ${project.description}
                </p>

                <div>
                    <span class="font-mono text-[11px] uppercase tracking-wider text-slate-400 block mb-2.5">Tecnologías aplicadas</span>
                    <div class="flex flex-wrap gap-2">
                        ${project.tech.map(t => `<span class="px-3 py-1.5 rounded-lg bg-[#06090E] text-slate-200 font-mono text-xs border border-white/10">${t}</span>`).join('')}
                    </div>
                </div>

                <div class="pt-5 border-t border-white/10 flex justify-end gap-3">
                    <button type="button" onclick="closeProjectModal()" class="btn-press px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-200 text-sm font-medium">Cerrar</button>
                    <button type="button" onclick="closeProjectModal(); selectPlanAndScroll('${targetArea}', 'Me interesa un proyecto similar a: ${project.title.replace(/'/g, '')}');" class="btn-press px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm flex items-center gap-2">
                        <span>Cotizar algo similar</span>
                        <i class="ph-bold ph-arrow-right"></i>
                    </button>
                </div>
            </div>
        `;
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    const closeBtn = modal.querySelector('button');
    if (closeBtn) closeBtn.focus();
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;
    const video = modal.querySelector('video');
    if (video) video.pause();
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
    }
}

function toggleBioModal(show) {
    const modal = document.getElementById('bio-modal');
    if (!modal) return;
    if (show) {
        lastFocusedElement = document.activeElement;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
        const closeBtn = modal.querySelector('button');
        if (closeBtn) closeBtn.focus();
    } else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    }
}

function toggleMobileMenu(forceState) {
    const drawer = document.getElementById('mobile-menu');
    const btn = document.getElementById('mobile-menu-btn');
    if (!drawer) return;

    const isOpen = drawer.classList.contains('hidden') === false;
    const nextOpen = typeof forceState === 'boolean' ? forceState : !isOpen;

    if (nextOpen) {
        drawer.classList.remove('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'true');
    } else {
        drawer.classList.add('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'false');
    }
}

// ==========================================================================
// 4. ACORDEÓN FAQ ACCESIBLE
// ==========================================================================
function toggleFaq(button) {
    const item = button.closest('.faq-item');
    if (!item) return;

    const isOpen = item.getAttribute('data-open') === 'true';
    const nextState = !isOpen;

    item.setAttribute('data-open', nextState ? 'true' : 'false');
    button.setAttribute('aria-expanded', nextState ? 'true' : 'false');
}

// ==========================================================================
// 5. COTIZADOR INTERACTIVO & BRIEF DIRECTO A WHATSAPP
// ==========================================================================
let selectedCategory = 'Video IA & Motion Graphics';

function setQuoteCategory(categoryName) {
    selectedCategory = categoryName;
    const buttons = document.querySelectorAll('.quote-cat-btn');
    buttons.forEach(btn => {
        const isSelected = btn.getAttribute('data-cat') === categoryName;
        btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        btn.className = isSelected
            ? 'quote-cat-btn btn-press p-4 rounded-xl border border-orange-500/70 bg-orange-500/10 text-left transition-colors'
            : 'quote-cat-btn btn-press p-4 rounded-xl border border-white/10 bg-[#06090E] hover:border-white/25 text-left transition-colors';
    });
    updateWhatsAppPreview();
}

function selectServiceAndScroll(serviceName) {
    setQuoteCategory(serviceName);
    const cotizadorSection = document.getElementById('cotizador');
    if (cotizadorSection) {
        cotizadorSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function selectPlanAndScroll(categoryName, presetNote) {
    setQuoteCategory(categoryName);
    const detailsInput = document.getElementById('quote-details');
    if (detailsInput && presetNote) {
        detailsInput.value = presetNote;
        updateWhatsAppPreview();
    }
    const cotizadorSection = document.getElementById('cotizador');
    if (cotizadorSection) {
        cotizadorSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function buildBriefText() {
    const nameInput = document.getElementById('quote-name');
    const urgencySelect = document.getElementById('quote-urgency');
    const detailsInput = document.getElementById('quote-details');

    const name = (nameInput && nameInput.value.trim()) || 'Por definir';
    const urgency = (urgencySelect && urgencySelect.value) || 'Lo antes posible';
    const details = (detailsInput && detailsInput.value.trim()) || 'Me gustaría recibir asesoría y propuesta para mi proyecto.';

    return `Hola Pedro (xDiciTech), quiero cotizar un proyecto:\n\n` +
           `• Cliente / Empresa: ${name}\n` +
           `• Servicio de interés: ${selectedCategory}\n` +
           `• Plazo estimado: ${urgency}\n` +
           `• Detalles: ${details}\n\n` +
           `¿Podemos conversar sobre alcance y tiempos?`;
}

function updateWhatsAppPreview() {
    const previewBox = document.getElementById('whatsapp-preview-box');
    if (previewBox) {
        previewBox.textContent = buildBriefText();
    }
}

function sendQuoteViaWhatsApp() {
    const text = encodeURIComponent(buildBriefText());
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${text}`;

    const btnLabel = document.getElementById('whatsapp-send-label');
    if (btnLabel) {
        const original = btnLabel.textContent;
        btnLabel.textContent = 'Abriendo WhatsApp...';
        setTimeout(() => {
            btnLabel.textContent = original;
        }, 1800);
    }

    window.open(url, '_blank', 'noopener,noreferrer');
}

function sendDirectWhatsApp() {
    const msg = encodeURIComponent('Hola Pedro, visité xDiciTech y me gustaría consultar por un proyecto para mi negocio.');
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${msg}`;
    window.open(url, '_blank', 'noopener,noreferrer');
}

function copyBriefToClipboard() {
    const text = buildBriefText();
    const copyBtnText = document.getElementById('copy-btn-text');

    const showCopied = () => {
        if (copyBtnText) {
            copyBtnText.textContent = 'Copiado';
            setTimeout(() => {
                copyBtnText.textContent = 'Copiar texto';
            }, 2000);
        }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showCopied).catch(() => {});
    } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = text;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showCopied();
    }
}

// Stub de compatibilidad únicamente para 404.html
const RocketLoader = {
    show: function(options = {}) {
        if (typeof options.onComplete === 'function') {
            options.onComplete();
        }
    },
    hide: function() {}
};

// ==========================================================================
// 6. INICIALIZACIÓN Y EVENTOS GLOBALES
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    renderPortfolio('all');
    updateWhatsAppPreview();

    if (typeof window.observeRevealElements === 'function') {
        window.observeRevealElements();
    }

    // Soporte de enlace directo desde Bio de Instagram (?bio=1 o #bio)
    const params = new URLSearchParams(window.location.search);
    if (params.get('bio') === '1' || window.location.hash === '#bio') {
        toggleBioModal(true);
    }
});

// Cerrar modales o menú móvil con tecla Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProjectModal();
        toggleBioModal(false);
        toggleMobileMenu(false);
    }
});

window.switchHeroReel = switchHeroReel;
window.toggleHeroMute = toggleHeroMute;
window.renderPortfolio = renderPortfolio;
window.filterPortfolio = filterPortfolio;
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
window.toggleBioModal = toggleBioModal;
window.toggleMobileMenu = toggleMobileMenu;
window.toggleFaq = toggleFaq;
window.setQuoteCategory = setQuoteCategory;
window.selectServiceAndScroll = selectServiceAndScroll;
window.selectPlanAndScroll = selectPlanAndScroll;
window.updateWhatsAppPreview = updateWhatsAppPreview;
window.sendQuoteViaWhatsApp = sendQuoteViaWhatsApp;
window.sendDirectWhatsApp = sendDirectWhatsApp;
window.copyBriefToClipboard = copyBriefToClipboard;
window.RocketLoader = RocketLoader;
