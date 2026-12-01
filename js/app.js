/**
 * ==========================================================================
 * xDiciTech — Lógica Interactiva: Showreel, Pipeline IA, Bento & WhatsApp
 * Archivo: js/app.js
 * ==========================================================================
 */

const WHATSAPP_PHONE = "593998985649";

// ==========================================================================
// 1. SHOWREEL DEL HERO CON TIMECODE EN VIVO Y CROSSFADE SUAVE
// ==========================================================================
const heroReels = {
    machala: {
        title: 'Intervención "Machala Upside Down"',
        meta: 'VFX + IA Generativa · Alcance orgánico local',
        pipeline: 'Monumento real → Composición IA → After Effects 60fps',
        video: 'videos/stranger_things_machala.mp4',
        poster: 'videos/stranger_things_machala.jpg',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DRh56HCjPyJ/'
    },
    veo: {
        title: 'Comercial "Videos Imposibles"',
        meta: 'Google Veo 3.1 · Spot publicitario sin rodaje físico',
        pipeline: 'Guion comercial → Síntesis Veo 3.1 → Color Grading',
        video: 'videos/veo_videos_imposibles.mp4',
        poster: 'videos/veo_videos_imposibles.jpg',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DQwlkVujSMD/'
    },
    spartan: {
        title: 'Cinemática 3D "Spartan Resting"',
        meta: 'Blender 3D + Iluminación CGI + Diseño Sonoro',
        pipeline: 'Escena 3D → Shaders reflectivos → Masterización de audio',
        video: 'videos/spartan_halo_render.mp4',
        poster: 'videos/spartan_halo_render.jpg',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DbHoou8OMe9/'
    }
};

function formatTimecode(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
}

function initHeroTimecode() {
    const videoEl = document.getElementById('hero-reel-video');
    const progressEl = document.getElementById('hero-reel-progress');
    const timecodeEl = document.getElementById('hero-reel-timecode');
    if (!videoEl) return;

    const updateReadout = () => {
        const dur = videoEl.duration || 0;
        const cur = videoEl.currentTime || 0;
        if (progressEl && dur > 0) {
            const ratio = Math.min(Math.max(cur / dur, 0), 1);
            progressEl.style.transform = `scaleX(${ratio})`;
        }
        if (timecodeEl) {
            timecodeEl.textContent = dur > 0
                ? `${formatTimecode(cur)} / ${formatTimecode(dur)}`
                : '00:00 / --:--';
        }
    };

    videoEl.addEventListener('timeupdate', updateReadout);
    videoEl.addEventListener('loadedmetadata', updateReadout);
}

function switchHeroReel(key) {
    const reel = heroReels[key];
    if (!reel) return;

    const videoEl = document.getElementById('hero-reel-video');
    const stageWrap = document.getElementById('hero-stage-frame');
    const titleEl = document.getElementById('hero-reel-title');
    const metaEl = document.getElementById('hero-reel-meta');
    const pipeEl = document.getElementById('hero-reel-pipeline');
    const linkEl = document.getElementById('hero-reel-link');
    const progressEl = document.getElementById('hero-reel-progress');

    Object.keys(heroReels).forEach(k => {
        const tabBtn = document.getElementById(`hero-reel-tab-${k}`);
        if (!tabBtn) return;
        const active = k === key;
        tabBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
        tabBtn.className = active
            ? 'btn-press px-3.5 py-2 rounded-lg text-xs font-bold bg-[#FF6B2B] text-[#06080D]'
            : 'btn-press px-3.5 py-2 rounded-lg text-xs font-semibold text-[#D1DAE6] hover:text-white bg-[#06080D] border border-[#222C40]';
    });

    if (stageWrap) stageWrap.classList.add('is-swapping');

    setTimeout(() => {
        if (videoEl) {
            const wasMuted = videoEl.muted;
            videoEl.src = reel.video;
            videoEl.poster = reel.poster;
            videoEl.muted = wasMuted;
            if (progressEl) progressEl.style.transform = 'scaleX(0)';
            videoEl.play().catch(() => {});
        }
        if (titleEl) titleEl.textContent = reel.title;
        if (metaEl) metaEl.textContent = reel.meta;
        if (pipeEl) pipeEl.textContent = reel.pipeline;
        if (linkEl) linkEl.href = reel.reelUrl;
        if (stageWrap) stageWrap.classList.remove('is-swapping');
    }, 150);
}

function toggleHeroMute() {
    const videoEl = document.getElementById('hero-reel-video');
    const iconEl = document.getElementById('hero-mute-icon');
    const labelEl = document.getElementById('hero-mute-label');
    if (!videoEl) return;

    videoEl.muted = !videoEl.muted;
    if (iconEl) {
        iconEl.className = videoEl.muted ? 'ph-bold ph-speaker-slash text-sm' : 'ph-bold ph-speaker-high text-sm text-[#FF6B2B]';
    }
    if (labelEl) {
        labelEl.textContent = videoEl.muted ? 'Audio OFF' : 'Audio ON';
    }
}

// ==========================================================================
// 2. SELECTOR INTERACTIVO DE PIPELINE DE PRODUCCIÓN (DIFERENCIADOR 2026)
// ==========================================================================
const pipelineStages = [
    {
        step: 'FASE 01 / DIRECCIÓN COMERCIAL',
        title: 'Guion de retención y arquitectura visual antes de generar un solo pixel',
        summary: 'La diferencia entre un video casero hecho con IA y un comercial que vende está en la dirección creativa. Analizamos el dolor de tu cliente ideal en los primeros 3 segundos y diseñamos cada plano con intención publicitaria.',
        specLabel: 'ENTREGABLE DE FASE',
        specValue: 'Escaleta comercial + Dirección de arte + Hook visual',
        codeReadout: 'prompt_spec: { camera: "anamorphic_35mm", lighting: "golden_hour_desert", pacing: "hook_0_3s", target: "conversion_meta_ads" }',
        advantage: 'Sin improvisación: sabes exactamente qué historia contará tu marca antes de producir.'
    },
    {
        step: 'FASE 02 / SÍNTESIS CINEMATOGRÁFICA IA & 3D',
        title: 'Escenas que costarían miles de dólares en rodaje, creadas en estudio digital',
        summary: 'Combinamos Google Veo 3.1, Runway y modelado en Blender 3D para construir locaciones, vehículos, efectos climáticos o renders de producto con coherencia física y sin gastos de alquiler de equipos ni locaciones.',
        specLabel: 'MOTOR DE SÍNTESIS',
        specValue: 'Google Veo 3.1 + Runway Gen-3 + Blender CGI',
        codeReadout: 'render_pipeline: { engine: "veo_3_1_hd", physics: "coherent_motion", vfx_layers: 4, traditional_shoot_cost_saved: "80%" }',
        advantage: 'Impacto visual de gran marca accesible para negocios y empresas en crecimiento.'
    },
    {
        step: 'FASE 03 / POSTPRODUCCIÓN 60 FPS & EMBUDO WEB',
        title: 'Edición de alto impacto conectada a un sistema web que cierra ventas',
        summary: 'Integramos tipografía cinética, diseño sonoro y colorización en After Effects. Y para que las vistas no se queden en simples likes, conectamos la campaña a una landing o catálogo ultrarrápido directo a tu WhatsApp.',
        specLabel: 'CONVERSIÓN FINAL',
        specValue: 'Master 9:16 / 16:9 a 60 FPS + Landing / Catálogo WhatsApp',
        codeReadout: 'deploy_target: { framerate: "60fps", web_stack: "tailwind_firebase", checkout_route: "wa.me/direct_brief" }',
        advantage: 'Un solo estudio resuelve tanto la atención en redes como el cierre comercial en tu web.'
    }
];

function switchPipelineStep(index) {
    const data = pipelineStages[index];
    if (!data) return;

    const panel = document.getElementById('pipeline-display-panel');
    const stepEl = document.getElementById('pipe-step-tag');
    const titleEl = document.getElementById('pipe-title');
    const summaryEl = document.getElementById('pipe-summary');
    const specLabelEl = document.getElementById('pipe-spec-label');
    const specValEl = document.getElementById('pipe-spec-value');
    const codeEl = document.getElementById('pipe-code-box');
    const advEl = document.getElementById('pipe-advantage');

    for (let i = 0; i < 3; i++) {
        const btn = document.getElementById(`pipe-tab-${i}`);
        if (!btn) continue;
        const active = i === index;
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
        btn.className = active
            ? 'btn-press text-left p-5 rounded-xl bg-[#141B2B] border border-[#FF6B2B] transition-colors'
            : 'btn-press text-left p-5 rounded-xl bg-[#0E131F] border border-[#222C40] hover:border-[#384766] transition-colors';
    }

    if (panel) panel.classList.add('is-swapping');

    setTimeout(() => {
        if (stepEl) stepEl.textContent = data.step;
        if (titleEl) titleEl.textContent = data.title;
        if (summaryEl) summaryEl.textContent = data.summary;
        if (specLabelEl) specLabelEl.textContent = data.specLabel;
        if (specValEl) specValEl.textContent = data.specValue;
        if (codeEl) codeEl.textContent = data.codeReadout;
        if (advEl) advEl.textContent = data.advantage;
        if (panel) panel.classList.remove('is-swapping');
    }, 130);
}

// ==========================================================================
// 3. PORTAFOLIO EDITORIAL ASIMÉTRICO (BENTO GRID)
// ==========================================================================
const portfolioProjects = [
    {
        id: 'p_veo',
        category: 'design',
        featuredSpan: 'lg:col-span-7',
        badge: 'Google Veo 3.1 · Spot IA',
        title: 'Comercial "Videos Imposibles"',
        subtitle: 'Producción publicitaria cinematográfica generada con Google Veo 3.1 y postproducción en After Effects.',
        description: 'Escena comercial en vehículo descapotable acelerando por el desierto con física, polvo e iluminación hiperrealista. Demuestra cómo las marcas locales y nacionales pueden lanzar comerciales de alto presupuesto sin costos de rodaje físico.',
        tech: ['Google Veo 3.1', 'After Effects', 'Color Grading', 'Formato 9:16'],
        accent: 'signal',
        icon: 'ph-video-camera',
        video: 'videos/veo_videos_imposibles.mp4',
        poster: 'videos/veo_videos_imposibles.jpg',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DQwlkVujSMD/'
    },
    {
        id: 'p2',
        category: 'design',
        featuredSpan: 'lg:col-span-5',
        badge: 'VFX · Campaña Viral Local',
        title: 'Intervención "Machala Upside Down"',
        subtitle: 'Stranger Things en el monumento icónico de Machala: dirección creativa y VFX con IA.',
        description: 'Recreación cinematográfica del redondel emblemático de Machala bajo tormenta eléctrica y atmósfera de Stranger Things. Diseñada para capturar atención inmediata e impulsar conversación orgánica regional.',
        tech: ['IA Generativa', 'Composición VFX', 'After Effects', 'Storytelling'],
        accent: 'signal',
        icon: 'ph-film-strip',
        video: 'videos/stranger_things_machala.mp4',
        poster: 'videos/stranger_things_machala.jpg',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DRh56HCjPyJ/'
    },
    {
        id: 'p_spartan',
        category: 'design',
        featuredSpan: 'lg:col-span-4',
        badge: 'CGI & Render 3D',
        title: 'Cinemática 3D "Spartan Resting"',
        subtitle: 'Iluminación natural fotorrealista, materiales reflectivos y atmósfera sonora.',
        description: 'Composición 3D de alta fidelidad con reflejos ópticos en visor dorado y diseño sonoro envolvente, demostrando control técnico sobre texturas, cámara e iluminación CGI.',
        tech: ['Blender 3D', 'Shaders CGI', 'VFX', 'Sound Design'],
        accent: 'signal',
        icon: 'ph-cube',
        video: 'videos/spartan_halo_render.mp4',
        poster: 'videos/spartan_halo_render.jpg',
        reelUrl: 'https://www.instagram.com/xdicitech/reel/DbHoou8OMe9/'
    },
    {
        id: 'p1',
        category: 'web',
        featuredSpan: 'lg:col-span-4',
        badge: 'SaaS en Vivo · Web App',
        title: 'Vuelve — Fidelización QR y Gift Cards',
        subtitle: 'Tarjetas digitales de sellos y Gift Cards con unboxing para comercios locales, sin apps y con Google Wallet.',
        description: 'Plataforma SaaS en producción para comercios locales en Ecuador y Latinoamérica. El cliente escanea el QR del mostrador y guarda su tarjeta en 10 segundos (pantalla de inicio o Google Wallet) sin descargar apps. Desde la Terminal de Caja (/cajero) se sella en 2 segundos con freno anti-fraude de 60s. Integra Gift Cards virales con 6 plantillas y unboxing animado, referidos por WhatsApp (+1 sello), geofencing GPS, Megáfono Flash, modo multi-sucursal y Dashboard ROI.',
        highlights: [
            'Alta en 10s vía QR + pase oficial en Google Wallet',
            'Terminal de Caja (/cajero) en 2s con anti-fraude 60s',
            'Gift Cards con unboxing, geofencing GPS y Dashboard ROI'
        ],
        screenshot: 'images/projects/vuelve-hero.png',
        liveUrl: 'https://vuelv.web.app/landing',
        liveDomain: 'vuelv.web.app/landing',
        tech: ['Firebase Cloud', 'Google Wallet', 'Escáner QR'],
        accent: 'cobalt',
        icon: 'ph-qr-code'
    },
    {
        id: 'p_spaceprint',
        category: 'web',
        featuredSpan: 'lg:col-span-4',
        badge: 'E-commerce · Visor 3D',
        title: 'Space Print 3D — Tienda y Cotizador STL',
        subtitle: 'Plataforma de impresión 3D en resina y filamento con visor WebGL de modelos .STL y pedidos por WhatsApp.',
        description: 'Sitio web y tienda en producción para Space Print 3D (Machala, con envíos a todo Ecuador). Integra un catálogo dinámico en Firestore con 65+ productos filtrables por material (Resina 4K SLA y Filamento PLA+), guía visual de escalas, galería de trabajos reales y un asistente de cotización en 3 pasos con visor 3D WebGL local para archivos .STL que calcula dimensiones aproximadas antes de enviar la orden a WhatsApp.',
        highlights: [
            'Visor 3D WebGL local para archivos .STL con cálculo de medidas',
            'Catálogo dinámico (65+ productos) con filtros y carrito WhatsApp',
            'Galería de trabajos reales, PWA y panel admin en Firestore'
        ],
        screenshot: 'images/projects/spaceprint3d-hero.png',
        liveUrl: 'https://spaceprint3d.run.place/',
        liveDomain: 'spaceprint3d.run.place',
        tech: ['WebGL 3D', 'Firestore', 'Tailwind CSS'],
        accent: 'cobalt',
        icon: 'ph-cube-transparent'
    },
    {
        id: 'p4',
        category: 'web',
        featuredSpan: 'lg:col-span-6',
        badge: 'Conversión WhatsApp',
        title: 'Catálogo Interactivo sin Comisiones',
        subtitle: 'Selección ágil de productos en móvil con orden estructurada directa a WhatsApp.',
        description: 'Plataforma web rápida para comercios, tiendas y restaurantes donde el comprador filtra el inventario, arma su carrito con cálculo exacto y envía el pedido listo para despachar en un clic.',
        highlights: [
            'Filtrado instantáneo por categorías y búsqueda móvil',
            'Carrito con subtotal automático y sin comisiones',
            'Envío de orden estructurada directo a WhatsApp'
        ],
        stageType: 'whatsapp-commerce',
        tech: ['Tailwind CSS', 'JavaScript', 'WhatsApp API'],
        accent: 'cobalt',
        icon: 'ph-shopping-bag-open'
    },
    {
        id: 'p5',
        category: 'design',
        featuredSpan: 'lg:col-span-6',
        badge: 'Branding & Posicionamiento',
        title: 'Metodología de Marca "x-Di-Ci-Tech"',
        subtitle: 'Identidad visual y sistema gráfico construido para diferenciación B2B.',
        description: 'Arquitectura estratégica que une visión innovadora, diseño persuasivo, rigor analítico y ejecución tecnológica para empresas que buscan dejar atrás una imagen genérica.',
        highlights: [
            'Sistema tipográfico y paleta de alto contraste',
            'Lineamientos de tono comercial y copy B2B',
            'Manual aplicable a redes, web y piezas de venta'
        ],
        stageType: 'brand-system',
        tech: ['Identidad Visual', 'Sistema Gráfico', 'Estrategia B2B'],
        accent: 'signal',
        icon: 'ph-bezier-curve',
        reelUrl: 'https://www.instagram.com/xdicitech/p/DP5Pr4bjf8Y/'
    },
    {
        id: 'p3',
        category: 'iot',
        featuredSpan: 'lg:col-span-6',
        badge: 'Hardware + Web IoT',
        title: 'Telemetría & Control con ESP32',
        subtitle: 'Monitoreo térmico y encendido remoto comercial desde el navegador.',
        description: 'Integración electrónica con microcontroladores ESP32, sondas ambientales y relés industriales conectados a alertas en WhatsApp para cuartos fríos, farmacias, camaroneras y locales.',
        highlights: [
            'Lectura térmica continua con umbrales configurables',
            'Activación remota de relés industriales vía web',
            'Alertas automáticas a WhatsApp ante anomalías'
        ],
        stageType: 'iot-telemetry',
        tech: ['ESP32 / C++', 'Sensores IoT', 'Relés Potencia'],
        accent: 'emerald',
        icon: 'ph-cpu'
    },
    {
        id: 'p6',
        category: 'iot',
        featuredSpan: 'lg:col-span-6',
        badge: 'Automatización Física',
        title: 'Supervisión de Accesos y Apertura',
        subtitle: 'Sensores electrónicos con registro en la nube fuera de horario laboral.',
        description: 'Solución de seguridad y control para bodegas y oficinas que notifica al instante cualquier apertura no programada con bitácora digital accesible desde el teléfono.',
        highlights: [
            'Detección inmediata de apertura fuera de horario',
            'Bitácora digital con fecha y hora en la nube',
            'Notificación móvil instantánea para administradores'
        ],
        stageType: 'iot-access',
        tech: ['Electrónica Digital', 'Sensores', 'Cloud Log'],
        accent: 'emerald',
        icon: 'ph-shield-check'
    }
];

function renderProjectVisualStage(p, isHeroCard) {
    const aspectClass = isHeroCard ? 'aspect-[16/10]' : 'aspect-video';

    if (p.video) {
        return `
            <div class="relative rounded-xl overflow-hidden ${aspectClass} bg-[#040609] mb-5 cursor-pointer border border-[#1E273B]" onclick="openProjectModal('${p.id}')">
                <video src="${p.video}" poster="${p.poster}" loop muted playsinline preload="metadata"
                    onmouseover="this.play().catch(()=>{})" onmouseout="this.pause()"
                    class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"></video>
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none"></div>
                <div class="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
                    <span class="px-3 py-1 rounded-md bg-[#06080D]/90 backdrop-blur-sm text-xs font-mono text-[#F8FAFC] inline-flex items-center gap-1.5 border border-white/10">
                        <i class="ph-fill ph-play text-[#FF6B2B]"></i>
                        <span>Reproducir pieza</span>
                    </span>
                    <span class="px-2.5 py-1 rounded-md bg-[#06080D]/85 text-[11px] font-mono text-[#D1DAE6]">HD · Reel</span>
                </div>
            </div>
        `;
    }

    if (p.screenshot) {
        return `
            <div class="relative rounded-xl overflow-hidden ${aspectClass} bg-[#040609] border border-[#222C40] mb-5 cursor-pointer flex flex-col" onclick="openProjectModal('${p.id}')">
                <div class="h-7 px-3 bg-[#090D16] border-b border-[#1D2538] flex items-center justify-between shrink-0">
                    <div class="flex items-center gap-1.5" aria-hidden="true">
                        <span class="w-2 h-2 rounded-full bg-[#334155]"></span>
                        <span class="w-2 h-2 rounded-full bg-[#334155]"></span>
                        <span class="w-2 h-2 rounded-full bg-[#334155]"></span>
                    </div>
                    <span class="font-mono text-[10px] text-[#94A3B8] truncate px-2 inline-flex items-center gap-1.5">
                        <span class="w-1.5 h-1.5 rounded-full bg-[#10B981] shrink-0"></span>
                        <span class="truncate">${p.liveDomain || p.liveUrl}</span>
                    </span>
                    <i class="ph-bold ph-arrow-up-right text-[11px] text-[#60A5FA]" aria-hidden="true"></i>
                </div>
                <div class="relative flex-1 overflow-hidden bg-[#040609]">
                    <img src="${p.screenshot}" alt="Vista previa de ${p.title}" loading="lazy"
                        class="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                    <div class="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#040609]/80 to-transparent pointer-events-none"></div>
                </div>
            </div>
        `;
    }

    const stageSpecimens = {
        'whatsapp-commerce': `
            <div class="relative rounded-xl overflow-hidden ${aspectClass} bg-gradient-to-br from-[#0B1220] via-[#070B13] to-[#040609] border border-[#222C40] mb-5 cursor-pointer p-4 flex items-center justify-center" onclick="openProjectModal('${p.id}')">
                <div class="w-full max-w-[260px] rounded-xl bg-[#0E131F] border border-[#243047] p-3.5 shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-1">
                    <div class="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#1E273B]">
                        <span class="font-mono text-[10px] text-[#93C5FD]">CATÁLOGO MÓVIL</span>
                        <span class="font-mono text-[10px] text-[#34D399]">0% COMISIÓN</span>
                    </div>
                    <div class="space-y-2 mb-3">
                        <div class="flex items-center justify-between text-xs">
                            <span class="text-[#F8FAFC] font-medium">2× Combo Clásico</span>
                            <span class="font-mono text-[#D1DAE6]">$18.00</span>
                        </div>
                        <div class="flex items-center justify-between text-xs">
                            <span class="text-[#F8FAFC] font-medium">1× Edición Especial</span>
                            <span class="font-mono text-[#D1DAE6]">$30.00</span>
                        </div>
                    </div>
                    <div class="rounded-lg bg-[#10B981]/15 border border-[#10B981]/40 px-3 py-1.5 flex items-center justify-between text-[11px] font-semibold text-[#6EE7B7]">
                        <span class="inline-flex items-center gap-1.5"><i class="ph-fill ph-whatsapp-logo"></i> Enviar orden · $48.00</span>
                        <i class="ph-bold ph-arrow-right"></i>
                    </div>
                </div>
            </div>
        `,
        'brand-system': `
            <div class="relative rounded-xl overflow-hidden ${aspectClass} bg-gradient-to-br from-[#141016] via-[#0A0D16] to-[#040609] border border-[#222C40] mb-5 cursor-pointer p-4 flex items-center justify-between gap-4" onclick="openProjectModal('${p.id}')">
                <div class="space-y-1.5">
                    <span class="font-mono text-[10px] tracking-widest text-[#FF9E75] uppercase block">Sistema Visual B2B</span>
                    <div class="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-white leading-none transition-transform duration-500 ease-out group-hover:translate-x-1">x-Di-Ci-Tech</div>
                    <div class="flex items-center gap-1.5 pt-2">
                        <span class="w-6 h-2.5 rounded-sm bg-[#FF6B2B]"></span>
                        <span class="w-6 h-2.5 rounded-sm bg-[#3B82F6]"></span>
                        <span class="w-6 h-2.5 rounded-sm bg-[#F4F2EC]"></span>
                        <span class="w-6 h-2.5 rounded-sm bg-[#161F33] border border-white/15"></span>
                    </div>
                </div>
                <div class="w-16 h-16 shrink-0 rounded-2xl bg-[#06080D] border border-[#2A354D] flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-105">
                    <i class="ph-duotone ph-bezier-curve text-3xl text-[#FF6B2B]"></i>
                </div>
            </div>
        `,
        'iot-telemetry': `
            <div class="relative rounded-xl overflow-hidden ${aspectClass} bg-gradient-to-br from-[#071512] via-[#070D14] to-[#040609] border border-[#222C40] mb-5 cursor-pointer p-4 flex flex-col justify-between" onclick="openProjectModal('${p.id}')">
                <div class="flex items-center justify-between">
                    <span class="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#6EE7B7]">
                        <span class="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span> NODE ESP32 · ONLINE
                    </span>
                    <span class="font-mono text-[10px] text-[#94A3B8]">MQTT / WEB</span>
                </div>
                <div class="grid grid-cols-3 gap-2 my-auto py-2 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                    <div class="rounded-lg bg-[#0B121D] border border-[#1E2E2B] p-2.5">
                        <span class="font-mono text-[10px] text-[#94A3B8] block">SONDA 01</span>
                        <span class="font-display font-bold text-lg text-white">2.4°C</span>
                    </div>
                    <div class="rounded-lg bg-[#0B121D] border border-[#1E2E2B] p-2.5">
                        <span class="font-mono text-[10px] text-[#94A3B8] block">RELÉ AC</span>
                        <span class="font-display font-bold text-lg text-[#34D399]">ACTIVO</span>
                    </div>
                    <div class="rounded-lg bg-[#0B121D] border border-[#1E2E2B] p-2.5">
                        <span class="font-mono text-[10px] text-[#94A3B8] block">ALERTA</span>
                        <span class="font-display font-bold text-lg text-[#F8FAFC]">WA OK</span>
                    </div>
                </div>
            </div>
        `,
        'iot-access': `
            <div class="relative rounded-xl overflow-hidden ${aspectClass} bg-gradient-to-br from-[#081316] via-[#080C14] to-[#040609] border border-[#222C40] mb-5 cursor-pointer p-4 flex flex-col justify-between" onclick="openProjectModal('${p.id}')">
                <div class="flex items-center justify-between">
                    <span class="font-mono text-[10px] text-[#6EE7B7]">BITÁCORA CLOUD</span>
                    <span class="font-mono text-[10px] text-[#94A3B8]">24/7 MONITOR</span>
                </div>
                <div class="space-y-2 my-auto py-1 transition-transform duration-500 ease-out group-hover:translate-x-1">
                    <div class="rounded-lg bg-[#0B121D] border border-[#1E2B3A] px-3 py-2 flex items-center justify-between text-xs">
                        <span class="text-[#F8FAFC] inline-flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-[#10B981]"></span> Bodega Principal</span>
                        <span class="font-mono text-[11px] text-[#6EE7B7]">CERRADA</span>
                    </div>
                    <div class="rounded-lg bg-[#0B121D] border border-[#3B261D] px-3 py-2 flex items-center justify-between text-xs">
                        <span class="text-[#F8FAFC] inline-flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-[#FF6B2B]"></span> Acceso Fuera Horario</span>
                        <span class="font-mono text-[11px] text-[#FF9E75]">ALERTA 22:14</span>
                    </div>
                </div>
            </div>
        `
    };

    return stageSpecimens[p.stageType] || '';
}

function renderPortfolio(filter = 'all') {
    const grid = document.getElementById('portfolio-grid');
    if (!grid) return;

    const filtered = filter === 'all'
        ? portfolioProjects
        : portfolioProjects.filter(p => p.category === filter);

    const badgeStyles = {
        signal: 'text-[#FF9E75]',
        cobalt: 'text-[#93C5FD]',
        emerald: 'text-[#6EE7B7]'
    };

    grid.innerHTML = filtered.map((p, idx) => {
        const spanClass = filter === 'all' ? p.featuredSpan : 'lg:col-span-4';
        const isHeroCard = filter === 'all' && idx < 2;
        const badgeClass = badgeStyles[p.accent] || badgeStyles.cobalt;
        const delayMs = Math.min(idx * 45, 220);
        const visualStage = renderProjectVisualStage(p, isHeroCard);

        const footerCta = p.liveUrl ? `
            <div class="flex items-center gap-2 shrink-0">
                <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer"
                    class="btn-press px-3 py-1.5 rounded-lg bg-[#3B82F6]/15 hover:bg-[#3B82F6]/25 border border-[#3B82F6]/40 text-xs font-semibold text-[#93C5FD] hover:text-white inline-flex items-center gap-1">
                    <span>Ver web</span>
                    <i class="ph-bold ph-arrow-up-right text-[11px]"></i>
                </a>
                <button type="button" onclick="openProjectModal('${p.id}')"
                    class="btn-press px-3 py-1.5 rounded-lg bg-[#161F33] hover:bg-[#1E2A44] text-xs font-semibold text-white inline-flex items-center gap-1">
                    <span>Caso</span>
                    <i class="ph-bold ph-arrow-right text-[#FF6B2B] text-[11px]"></i>
                </button>
            </div>
        ` : `
            <button type="button" onclick="openProjectModal('${p.id}')"
                class="btn-press shrink-0 px-3 py-1.5 rounded-lg bg-[#161F33] hover:bg-[#1E2A44] text-xs font-semibold text-white inline-flex items-center gap-1.5">
                <span>${p.video ? 'Reproducir' : 'Ver caso'}</span>
                <i class="ph-bold ph-arrow-up-right text-[#FF6B2B] text-[11px]"></i>
            </button>
        `;

        return `
            <article class="group studio-card studio-card-interactive rounded-2xl p-5 sm:p-6 flex flex-col justify-between ${spanClass}" data-reveal style="--delay: ${delayMs}ms;">
                <div>
                    ${visualStage}

                    <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="font-mono text-[11px] font-semibold uppercase tracking-wider ${badgeClass}">
                            ${p.badge}
                        </span>
                        <i class="ph-duotone ${p.icon} text-lg text-[#64748B]" aria-hidden="true"></i>
                    </div>

                    <h3 class="font-display font-bold ${isHeroCard ? 'text-2xl sm:text-[1.6rem]' : 'text-lg sm:text-xl'} text-white leading-snug mb-2">
                        <button type="button" onclick="openProjectModal('${p.id}')" class="text-left hover:text-[#FF9E75] transition-colors">
                            ${p.title}
                        </button>
                    </h3>
                    <p class="text-sm text-[#C7D2E2] leading-relaxed line-clamp-2 mb-5">
                        ${p.subtitle}
                    </p>
                </div>

                <div class="pt-3.5 border-t border-[#1D2538] flex items-center justify-between gap-3">
                    <span class="font-mono text-[11px] text-[#94A3B8] truncate">
                        ${p.tech.slice(0, 3).join(' · ')}
                    </span>
                    ${footerCta}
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
            ? 'btn-press px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-[#FF6B2B] text-[#06080D]'
            : 'btn-press px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-[#0E131F] text-[#D1DAE6] hover:text-white border border-[#222C40]';
    });

    const grid = document.getElementById('portfolio-grid');
    if (!grid) {
        renderPortfolio(category);
        return;
    }

    grid.classList.add('portfolio-grid-animating');
    setTimeout(() => {
        renderPortfolio(category);
        grid.classList.remove('portfolio-grid-animating');
    }, 150);
}

// ==========================================================================
// 4. MODALES NATIVOS (<dialog> TOP LAYER) & MENÚ MÓVIL
// ==========================================================================
function openProjectModal(projectId) {
    const project = portfolioProjects.find(p => p.id === projectId);
    if (!project) return;

    const content = document.getElementById('project-modal-content');
    const modal = document.getElementById('project-modal');
    if (!content || !modal) return;

    const areaMap = {
        web: 'Desarrollo Web & Sistemas',
        design: 'Video IA & Motion Graphics',
        iot: 'Electrónica & Automatización IoT'
    };
    const targetArea = areaMap[project.category] || 'Video IA & Motion Graphics';
    const safeTitle = project.title.replace(/'/g, '');

    if (project.video) {
        content.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
                <div class="md:col-span-5 flex flex-col items-center">
                    <div class="w-full max-w-[270px] sm:max-w-[300px] mx-auto rounded-2xl overflow-hidden aspect-[9/16] bg-black border border-[#222C40]">
                        <video src="${project.video}" poster="${project.poster}" controls autoplay loop playsinline class="w-full h-full object-cover bg-black"></video>
                    </div>
                    ${project.reelUrl ? `
                        <a href="${project.reelUrl}" target="_blank" rel="noopener noreferrer" class="btn-press mt-3.5 w-full max-w-[270px] sm:max-w-[300px] py-3 px-4 rounded-xl bg-[#161F33] hover:bg-[#1E2A44] text-white text-xs font-semibold flex items-center justify-center gap-2">
                            <i class="ph-fill ph-instagram-logo text-base text-[#FF6B2B]"></i>
                            <span>Ver publicación original en Instagram</span>
                            <i class="ph-bold ph-arrow-up-right text-xs"></i>
                        </a>
                    ` : ''}
                </div>

                <div class="md:col-span-7 flex flex-col justify-between space-y-5">
                    <div>
                        <span class="inline-block px-3 py-1 rounded-full bg-[#FF6B2B]/15 border border-[#FF6B2B]/40 text-[#FF9E75] font-mono text-xs mb-3">
                            ${project.badge}
                        </span>
                        <h1 class="font-display font-bold text-2xl sm:text-3xl text-white leading-tight">${project.title}</h1>
                        <p class="text-sm text-[#D1DAE6] mt-2">${project.subtitle}</p>

                        <p class="text-sm text-[#F8FAFC] leading-relaxed mt-5 pt-5 border-t border-[#222C40]">
                            ${project.description}
                        </p>

                        <div class="mt-5">
                            <span class="font-mono text-xs uppercase tracking-wider text-[#94A3B8] block mb-2.5">Stack de producción</span>
                            <div class="flex flex-wrap gap-2">
                                ${project.tech.map(t => `<span class="px-3 py-1.5 rounded-lg bg-[#06080D] text-[#F8FAFC] font-mono text-xs border border-[#222C40]">${t}</span>`).join('')}
                            </div>
                        </div>
                    </div>

                    <div class="pt-5 border-t border-[#222C40] flex flex-wrap items-center justify-end gap-3">
                        <button type="button" onclick="closeProjectModal()" class="btn-press px-4 py-3 rounded-xl bg-[#161F33] hover:bg-[#1E2A44] text-[#F8FAFC] text-sm font-semibold">Cerrar</button>
                        <button type="button" onclick="closeProjectModal(); selectPlanAndScroll('${targetArea}', 'Me interesa cotizar una producción como: ${safeTitle}');" class="btn-press btn-signal px-5 py-3 rounded-xl text-sm flex items-center gap-2">
                            <span>Cotizar algo similar</span>
                            <i class="ph-bold ph-arrow-right"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    } else {
        const modalBadgeStyles = {
            signal: 'bg-[#FF6B2B]/15 border-[#FF6B2B]/40 text-[#FF9E75]',
            cobalt: 'bg-[#3B82F6]/15 border-[#3B82F6]/40 text-[#93C5FD]',
            emerald: 'bg-[#10B981]/15 border-[#10B981]/40 text-[#6EE7B7]'
        };
        const modalBadgeClass = modalBadgeStyles[project.accent] || modalBadgeStyles.cobalt;

        content.innerHTML = `
            <div class="space-y-5 max-w-2xl mx-auto">
                <div>
                    <span class="inline-block px-3 py-1 rounded-full border ${modalBadgeClass} font-mono text-xs mb-3">
                        ${project.badge}
                    </span>
                    <h1 class="font-display font-bold text-2xl sm:text-3xl text-white leading-tight">${project.title}</h1>
                    <p class="text-sm text-[#D1DAE6] mt-2">${project.subtitle}</p>
                </div>

                ${project.screenshot ? `
                    <div class="rounded-xl overflow-hidden border border-[#222C40] bg-[#040609]">
                        <div class="h-8 px-3.5 bg-[#090D16] border-b border-[#1D2538] flex items-center justify-between">
                            <div class="flex items-center gap-1.5" aria-hidden="true">
                                <span class="w-2.5 h-2.5 rounded-full bg-[#334155]"></span>
                                <span class="w-2.5 h-2.5 rounded-full bg-[#334155]"></span>
                                <span class="w-2.5 h-2.5 rounded-full bg-[#334155]"></span>
                            </div>
                            <span class="font-mono text-[11px] text-[#94A3B8] inline-flex items-center gap-1.5">
                                <span class="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                                <span>${project.liveDomain || project.liveUrl}</span>
                            </span>
                            <span class="w-6"></span>
                        </div>
                        <img src="${project.screenshot}" alt="Captura en vivo de ${project.title}" class="w-full max-h-[320px] object-cover object-top">
                    </div>
                ` : ''}

                ${project.liveUrl ? `
                    <div class="p-3.5 rounded-xl bg-[#06080D] border border-[#222C40] flex flex-wrap items-center justify-between gap-3">
                        <span class="text-xs font-mono text-[#D1DAE6] inline-flex items-center gap-2">
                            <span class="w-2 h-2 rounded-full bg-[#10B981] shrink-0"></span>
                            <span>En producción: ${project.liveDomain || project.liveUrl}</span>
                        </span>
                        <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-press px-3.5 py-2 rounded-lg bg-[#3B82F6]/15 hover:bg-[#3B82F6]/25 border border-[#3B82F6]/40 text-[#93C5FD] hover:text-white font-mono text-xs font-semibold inline-flex items-center gap-1.5">
                            <span>Abrir sitio en vivo</span>
                            <i class="ph-bold ph-arrow-up-right"></i>
                        </a>
                    </div>
                ` : ''}

                ${project.reelUrl ? `
                    <div class="pt-3 flex items-center justify-between gap-3">
                        <span class="text-xs font-mono text-[#D1DAE6] inline-flex items-center gap-2">
                            <i class="ph-fill ph-instagram-logo text-[#FF6B2B] text-lg"></i>
                            Caso publicado en @xdicitech
                        </span>
                        <a href="${project.reelUrl}" target="_blank" rel="noopener noreferrer" class="btn-press px-3.5 py-2 rounded-lg bg-[#161F33] hover:bg-[#1E2A44] text-white font-mono text-xs inline-flex items-center gap-1.5">
                            <span>Abrir post</span>
                            <i class="ph-bold ph-arrow-up-right"></i>
                        </a>
                    </div>
                ` : ''}

                <p class="text-sm text-[#F8FAFC] leading-relaxed pt-4 border-t border-[#222C40]">
                    ${project.description}
                </p>

                ${Array.isArray(project.highlights) && project.highlights.length ? `
                    <div>
                        <span class="font-mono text-xs uppercase tracking-wider text-[#94A3B8] block mb-2.5">Capacidades clave</span>
                        <ul class="space-y-2">
                            ${project.highlights.map(item => `
                                <li class="flex items-start gap-2 text-sm text-[#D1DAE6]">
                                    <i class="ph-bold ph-check text-[#FF6B2B] mt-1 shrink-0" aria-hidden="true"></i>
                                    <span>${item}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                ` : ''}

                <div>
                    <span class="font-mono text-xs uppercase tracking-wider text-[#94A3B8] block mb-2.5">Tecnologías aplicadas</span>
                    <div class="flex flex-wrap gap-2">
                        ${project.tech.map(t => `<span class="px-3 py-1.5 rounded-lg bg-[#06080D] text-[#F8FAFC] font-mono text-xs border border-[#222C40]">${t}</span>`).join('')}
                    </div>
                </div>

                <div class="pt-5 border-t border-[#222C40] flex flex-wrap justify-end gap-3">
                    <button type="button" onclick="closeProjectModal()" class="btn-press px-4 py-3 rounded-xl bg-[#161F33] hover:bg-[#1E2A44] text-[#F8FAFC] text-sm font-semibold">Cerrar</button>
                    <button type="button" onclick="closeProjectModal(); selectPlanAndScroll('${targetArea}', 'Me interesa cotizar una solución como: ${safeTitle}');" class="btn-press btn-signal px-5 py-3 rounded-xl text-sm flex items-center gap-2">
                        <span>Cotizar proyecto similar</span>
                        <i class="ph-bold ph-arrow-right"></i>
                    </button>
                </div>
            </div>
        `;
    }

    if (!modal.open && typeof modal.showModal === 'function') {
        modal.showModal();
    }
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;
    const video = modal.querySelector('video');
    if (video) video.pause();
    if (modal.open && typeof modal.close === 'function') {
        modal.close();
    }
}

function toggleBioModal(show) {
    const modal = document.getElementById('bio-modal');
    if (!modal || typeof modal.showModal !== 'function') return;
    if (show) {
        if (!modal.open) modal.showModal();
    } else if (modal.open) {
        modal.close();
    }
}

function initNativeDialogs() {
    const projectModal = document.getElementById('project-modal');
    if (projectModal) {
        projectModal.addEventListener('close', () => {
            const video = projectModal.querySelector('video');
            if (video) video.pause();
        });
    }

    // Fallback progresivo para navegadores sin <dialog closedby="any"> (ej. Safari)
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

function toggleMobileMenu(forceState) {
    const drawer = document.getElementById('mobile-menu');
    const btn = document.getElementById('mobile-menu-btn');
    if (!drawer) return;

    const isOpen = !drawer.classList.contains('hidden');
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
// 5. COTIZADOR WHATSAPP
// ==========================================================================

let selectedCategory = 'Video IA & Motion Graphics';

function setQuoteCategory(categoryName) {
    selectedCategory = categoryName;
    const buttons = document.querySelectorAll('.quote-cat-btn');
    buttons.forEach(btn => {
        const isSelected = btn.getAttribute('data-cat') === categoryName;
        btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        btn.className = isSelected
            ? 'quote-cat-btn btn-press p-4 rounded-xl border-2 border-[#FF6B2B] bg-[#141B2B] text-left transition-colors'
            : 'quote-cat-btn btn-press p-4 rounded-xl border border-[#222C40] bg-[#0E131F] hover:border-[#384766] text-left transition-colors';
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

    const name = (nameInput && nameInput.value.trim()) || 'Por confirmar';
    const urgency = (urgencySelect && urgencySelect.value) || 'Lo antes posible';
    const details = (detailsInput && detailsInput.value.trim()) || 'Deseo recibir propuesta y asesoría para mi marca.';

    return `Hola Pedro (xDiciTech), quiero cotizar un proyecto:\n\n` +
           `• Cliente / Empresa: ${name}\n` +
           `• Línea de servicio: ${selectedCategory}\n` +
           `• Plazo estimado: ${urgency}\n` +
           `• Objetivo: ${details}\n\n` +
           `Quedo atento para revisar alcance y presupuesto.`;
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
    const msg = encodeURIComponent('Hola Pedro, vi el portafolio de xDiciTech y me gustaría conversar sobre un proyecto para mi empresa.');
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
                copyBtnText.textContent = 'Copiar brief';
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

const RocketLoader = {
    show: function(options = {}) {
        if (typeof options.onComplete === 'function') options.onComplete();
    },
    hide: function() {}
};

// ==========================================================================
// 6. INICIALIZACIÓN
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initNativeDialogs();
    initHeroTimecode();
    renderPortfolio('all');
    updateWhatsAppPreview();

    if (typeof window.observeRevealElements === 'function') {
        window.observeRevealElements();
    }
    if (typeof window.initScrollFloatingCta === 'function') {
        window.initScrollFloatingCta();
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get('bio') === '1' || window.location.hash === '#bio') {
        toggleBioModal(true);
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        toggleMobileMenu(false);
    }
});

window.switchHeroReel = switchHeroReel;
window.toggleHeroMute = toggleHeroMute;
window.switchPipelineStep = switchPipelineStep;
window.renderPortfolio = renderPortfolio;
window.filterPortfolio = filterPortfolio;
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
window.toggleBioModal = toggleBioModal;
window.toggleMobileMenu = toggleMobileMenu;
window.setQuoteCategory = setQuoteCategory;
window.selectServiceAndScroll = selectServiceAndScroll;
window.selectPlanAndScroll = selectPlanAndScroll;
window.updateWhatsAppPreview = updateWhatsAppPreview;
window.sendQuoteViaWhatsApp = sendQuoteViaWhatsApp;
window.sendDirectWhatsApp = sendDirectWhatsApp;
window.copyBriefToClipboard = copyBriefToClipboard;
window.RocketLoader = RocketLoader;
