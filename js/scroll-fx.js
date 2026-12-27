/**
 * ==========================================================================
 * xDiciTech — Motion Engine (Coordinated Single-RAF Loop, Zero Thrashing)
 * Magnet Hero Follow · Counter-Scrolling Marquee · Scrub Text · Sticky Stack
 * Archivo: js/scroll-fx.js
 * ==========================================================================
 */

let revealObserver = null;
let hasPendingReveals = false;
let floatingCtaUpdater = null;

// Shared coordinated scroll/resize state
let listenersBound = false;
let scrollTicking = false;
let resizeTicking = false;
let cachedMaxScroll = 1;
let cachedViewportH = 800;
let cachedViewportW = 1280;

// Module hooks invoked inside the unified read -> write pass
let readMarquee = null;
let writeMarquee = null;
let readScrub = null;
let writeScrub = null;
let readStack = null;
let writeStack = null;
let writeProgress = null;
let updateHeroAnchorCache = null;

function isReducedMotionPreferred() {
    if (typeof window.prefersReducedMotion === 'function') {
        return window.prefersReducedMotion();
    }
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function isFinePointerDesktop() {
    return Boolean(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
}

function runScrollFrame() {
    scrollTicking = false;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const vh = cachedViewportH;

    // ---- READ PHASE ----
    let pendingRevealsToShow = null;
    if (hasPendingReveals) {
        const targets = document.querySelectorAll('[data-reveal]:not(.is-visible), [data-corner-reveal]:not(.is-visible)');
        if (!targets.length) {
            hasPendingReveals = false;
        } else {
            pendingRevealsToShow = [];
            for (let i = 0; i < targets.length; i++) {
                const el = targets[i];
                if (el.getBoundingClientRect().top <= vh + 120) {
                    pendingRevealsToShow.push(el);
                }
            }
        }
    }

    const marqueeData = readMarquee ? readMarquee(scrollY, vh) : null;
    const scrubData = readScrub ? readScrub(vh) : null;
    const stackData = readStack ? readStack(vh) : null;
    if (updateHeroAnchorCache) updateHeroAnchorCache(scrollY, vh);

    // ---- WRITE PHASE ----
    if (pendingRevealsToShow && pendingRevealsToShow.length) {
        for (let i = 0; i < pendingRevealsToShow.length; i++) {
            const el = pendingRevealsToShow[i];
            el.classList.add('is-visible');
            if (revealObserver) revealObserver.unobserve(el);
        }
    }

    if (writeMarquee && marqueeData) writeMarquee(marqueeData);
    if (writeScrub && scrubData) writeScrub(scrubData);
    if (writeStack && stackData) writeStack(stackData);
    if (writeProgress) writeProgress(scrollY);
    if (floatingCtaUpdater) floatingCtaUpdater(scrollY);
}

function scheduleScrollTick() {
    if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(runScrollFrame);
    }
}

function refreshScrollMetrics() {
    cachedViewportH = window.innerHeight || document.documentElement.clientHeight || 800;
    cachedViewportW = window.innerWidth || document.documentElement.clientWidth || 1280;
    cachedMaxScroll = Math.max(document.documentElement.scrollHeight - cachedViewportH, 1);
    scheduleScrollTick();
}

function scheduleResizeTick() {
    if (!resizeTicking) {
        resizeTicking = true;
        window.requestAnimationFrame(() => {
            resizeTicking = false;
            refreshScrollMetrics();
        });
    }
}

function ensureGlobalListeners() {
    if (listenersBound) return;
    listenersBound = true;
    cachedViewportH = window.innerHeight || document.documentElement.clientHeight || 800;
    cachedViewportW = window.innerWidth || document.documentElement.clientWidth || 1280;
    cachedMaxScroll = Math.max(document.documentElement.scrollHeight - cachedViewportH, 1);

    window.addEventListener('scroll', scheduleScrollTick, { passive: true });
    window.addEventListener('resize', scheduleResizeTick, { passive: true });
    window.addEventListener('load', refreshScrollMetrics, { passive: true });
}

/* --------------------------------------------------------------------------
   1. SCROLL REVEAL & 4-CORNER LATERAL FLY-IN
   -------------------------------------------------------------------------- */
function observeRevealElements() {
    const targets = document.querySelectorAll('[data-reveal], [data-corner-reveal]');

    if (isReducedMotionPreferred() || !('IntersectionObserver' in window)) {
        targets.forEach(el => el.classList.add('is-visible'));
        hasPendingReveals = false;
        return;
    }

    if (revealObserver) revealObserver.disconnect();

    revealObserver = new IntersectionObserver((entries) => {
        for (let i = 0; i < entries.length; i++) {
            const entry = entries[i];
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        }
    }, { threshold: 0.01, rootMargin: '120px 0px 120px 0px' });

    let pendingCount = 0;
    targets.forEach(el => {
        if (!el.classList.contains('is-visible')) {
            pendingCount++;
            revealObserver.observe(el);
        }
    });
    hasPendingReveals = pendingCount > 0;

    ensureGlobalListeners();
    scheduleScrollTick();
}

/* --------------------------------------------------------------------------
   2. HERO MAGNETIC CURSOR FOLLOW (CACHED STATIC ANCHOR RECT)
   -------------------------------------------------------------------------- */
function initHeroMagnet() {
    if (!isFinePointerDesktop() || isReducedMotionPreferred()) return;
    const magnet = document.getElementById('hero-magnet');
    const anchor = magnet ? magnet.parentElement : null;
    const hero = document.getElementById('hero');
    if (!magnet || !anchor || !hero) return;

    const padding = 200;
    const strength = 3.6;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    let cachedRect = anchor.getBoundingClientRect();
    let rectDirty = false;

    const refreshRect = () => {
        cachedRect = anchor.getBoundingClientRect();
        rectDirty = false;
    };

    updateHeroAnchorCache = (scrollY, vh) => {
        if (scrollY <= vh * 1.2) {
            rectDirty = true;
        }
    };

    const tick = () => {
        currentX += (targetX - currentX) * 0.11;
        currentY += (targetY - currentY) * 0.11;

        if (Math.abs(targetX - currentX) < 0.12 && Math.abs(targetY - currentY) < 0.12) {
            currentX = targetX;
            currentY = targetY;
            magnet.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
            rafId = null;
            return;
        }

        magnet.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
        rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
        if (rafId === null) {
            rafId = window.requestAnimationFrame(tick);
        }
    };

    hero.addEventListener('pointermove', (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        if (rectDirty) refreshRect();

        const centerX = cachedRect.left + cachedRect.width / 2;
        const centerY = cachedRect.top + cachedRect.height / 2;
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;

        const withinX = Math.abs(dx) < cachedRect.width / 2 + padding;
        const withinY = Math.abs(dy) < cachedRect.height / 2 + padding;

        if (withinX && withinY) {
            targetX = Math.max(-34, Math.min(34, dx / strength));
            targetY = Math.max(-20, Math.min(20, dy / strength));
        } else {
            targetX = 0;
            targetY = 0;
        }
        startLoop();
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
        targetX = 0;
        targetY = 0;
        startLoop();
    });

    ensureGlobalListeners();
}

/* --------------------------------------------------------------------------
   3. SCROLL-DRIVEN DUAL COUNTER-SCROLLING MARQUEE
   -------------------------------------------------------------------------- */
function initDualMarqueeScroll() {
    if (isReducedMotionPreferred()) return;
    const section = document.getElementById('reel-wall');
    const row1 = document.getElementById('marquee-row-1');
    const row2 = document.getElementById('marquee-row-2');
    if (!section || !row1 || !row2) return;

    readMarquee = (scrollY, vh) => {
        const rect = section.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return null;
        const sectionTop = scrollY + rect.top;
        return (scrollY - sectionTop + vh) * 0.26;
    };

    writeMarquee = (offset) => {
        row1.style.transform = `translate3d(${(offset - 360).toFixed(2)}px, 0, 0)`;
        row2.style.transform = `translate3d(${(-(offset - 120)).toFixed(2)}px, 0, 0)`;
    };

    ensureGlobalListeners();
    scheduleScrollTick();
}

/* --------------------------------------------------------------------------
   4. ABOUT CHARACTER-BY-CHARACTER SCROLL SCRUB (A11Y + DELTA UPDATES)
   -------------------------------------------------------------------------- */
function initAboutScrubText() {
    const el = document.getElementById('about-scrub-text');
    const section = document.getElementById('estudio');
    if (!el || !section) return;

    if (isReducedMotionPreferred()) return;

    const rawText = el.textContent.trim().replace(/\s+/g, ' ');
    el.setAttribute('aria-label', rawText);

    const words = rawText.split(' ');
    const charSpans = [];
    const frag = document.createDocumentFragment();

    words.forEach((word, wIdx) => {
        const wordWrap = document.createElement('span');
        wordWrap.setAttribute('aria-hidden', 'true');
        wordWrap.style.display = 'inline-block';
        wordWrap.style.whiteSpace = 'nowrap';

        for (let i = 0; i < word.length; i++) {
            const ch = document.createElement('span');
            ch.className = 'scrub-char';
            ch.textContent = word[i];
            wordWrap.appendChild(ch);
            charSpans.push(ch);
        }

        frag.appendChild(wordWrap);
        if (wIdx < words.length - 1) {
            frag.appendChild(document.createTextNode(' '));
        }
    });

    el.textContent = '';
    el.appendChild(frag);

    const total = charSpans.length;
    let lastLitCount = -1;

    readScrub = (vh) => {
        const rect = section.getBoundingClientRect();
        const start = vh * 0.88;
        const end = vh * 0.28;
        const rawProgress = (start - rect.top) / Math.max(start - end + rect.height * 0.22, 1);
        const progress = Math.min(Math.max(rawProgress, 0), 1);
        const litCount = Math.floor(progress * total);
        return litCount === lastLitCount ? null : litCount;
    };

    writeScrub = (litCount) => {
        const from = lastLitCount === -1 ? 0 : Math.min(lastLitCount, litCount);
        const to = lastLitCount === -1 ? total - 1 : Math.max(lastLitCount, litCount);
        const upper = Math.min(to, total - 1);
        for (let i = Math.max(from, 0); i <= upper; i++) {
            charSpans[i].style.opacity = i <= litCount ? '1' : '0.35';
        }
        lastLitCount = litCount;
    };

    ensureGlobalListeners();
    scheduleScrollTick();
}

/* --------------------------------------------------------------------------
   5. PROJECTS STICKY CARD-STACKING SCALE-DOWN (CACHED + NO THRASHING)
   -------------------------------------------------------------------------- */
let cachedStackCards = [];
let cachedProyectosSection = null;

function initStickyStackCards() {
    cachedStackCards = Array.from(document.querySelectorAll('.stack-card'));
    cachedProyectosSection = document.getElementById('proyectos');

    if (!cachedStackCards.length) {
        readStack = null;
        writeStack = null;
        return;
    }

    readStack = (vh) => {
        const isDesktopStack = cachedViewportW >= 768 && !isReducedMotionPreferred();
        if (!isDesktopStack) {
            return { reset: true };
        }

        if (cachedProyectosSection) {
            const secRect = cachedProyectosSection.getBoundingClientRect();
            if (secRect.bottom < -200 || secRect.top > vh + 200) {
                return null;
            }
        }

        const total = cachedStackCards.length;
        const nextTops = new Array(total);
        for (let i = 0; i < total; i++) {
            const nextSlot = cachedStackCards[i + 1]?.parentElement;
            nextTops[i] = nextSlot ? nextSlot.getBoundingClientRect().top : null;
        }
        return { reset: false, vh, total, nextTops };
    };

    writeStack = (data) => {
        if (data.reset) {
            for (let i = 0; i < cachedStackCards.length; i++) {
                const card = cachedStackCards[i];
                if (card.dataset.lastScale !== '') {
                    card.style.transform = '';
                    card.dataset.lastScale = '';
                }
            }
            return;
        }

        const { vh, total, nextTops } = data;
        for (let i = 0; i < total; i++) {
            const card = cachedStackCards[i];
            const nextTop = nextTops[i];
            let scaleStr = '1';

            if (nextTop !== null) {
                const progress = Math.min(Math.max((vh - nextTop) / (vh * 0.78), 0), 1);
                const targetScale = 1 - (total - 1 - i) * 0.022;
                const currentScale = 1 - (1 - targetScale) * progress;
                scaleStr = currentScale.toFixed(4);
            }

            if (card.dataset.lastScale !== scaleStr) {
                card.style.transform = scaleStr === '1' ? 'scale(1)' : `scale(${scaleStr})`;
                card.dataset.lastScale = scaleStr;
            }
        }
    };

    ensureGlobalListeners();
    scheduleScrollTick();
}

/* --------------------------------------------------------------------------
   6. SCROLL PROGRESS BAR & FLOATING WHATSAPP CTA
   -------------------------------------------------------------------------- */
function initScrollProgress() {
    const bar = document.getElementById('scroll-progress-bar');
    if (!bar) return;

    let lastRatio = '';
    writeProgress = (scrollY) => {
        const ratio = Math.min(Math.max(scrollY / cachedMaxScroll, 0), 1).toFixed(4);
        if (ratio !== lastRatio) {
            bar.style.transform = `scaleX(${ratio})`;
            lastRatio = ratio;
        }
    };

    ensureGlobalListeners();
    refreshScrollMetrics();
}

function initScrollFloatingCta() {
    const floatingBar = document.getElementById('floating-whatsapp-bar');
    const cotizadorSection = document.getElementById('cotizador');
    const footerSection = document.querySelector('footer');
    if (!floatingBar) return;

    let isCotizadorVisible = false;
    let isFooterVisible = false;
    let lastShown = null;

    function updateFloatingState(knownScrollY) {
        const scrollY = typeof knownScrollY === 'number' ? knownScrollY : (window.scrollY || window.pageYOffset || 0);
        const mobileMenu = document.getElementById('mobile-menu');
        const isMenuOpen = Boolean(mobileMenu && !mobileMenu.hasAttribute('hidden') && mobileMenu.classList.contains('is-open'));
        const isDialogOpen = Boolean(document.querySelector('dialog[open]'));

        const shouldShow = scrollY > 520 && !isCotizadorVisible && !isFooterVisible && !isMenuOpen && !isDialogOpen;
        if (shouldShow !== lastShown) {
            floatingBar.classList.toggle('is-shown', shouldShow);
            lastShown = shouldShow;
        }
    }

    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver((entries) => {
            for (let i = 0; i < entries.length; i++) {
                const entry = entries[i];
                if (entry.target === cotizadorSection) isCotizadorVisible = entry.isIntersecting;
                if (entry.target === footerSection) isFooterVisible = entry.isIntersecting;
            }
            updateFloatingState();
        }, { threshold: 0.05 });

        if (cotizadorSection) sectionObserver.observe(cotizadorSection);
        if (footerSection) sectionObserver.observe(footerSection);
    }

    floatingCtaUpdater = updateFloatingState;
    window.updateFloatingCtaVisibility = () => updateFloatingState();
    ensureGlobalListeners();
    updateFloatingState();
}

window.observeRevealElements = observeRevealElements;
window.initHeroMagnet = initHeroMagnet;
window.initDualMarqueeScroll = initDualMarqueeScroll;
window.initAboutScrubText = initAboutScrubText;
window.initStickyStackCards = initStickyStackCards;
window.initScrollProgress = initScrollProgress;
window.initScrollFloatingCta = initScrollFloatingCta;
window.refreshScrollMetrics = refreshScrollMetrics;
window.updateFloatingCtaVisibility = () => {
    if (typeof floatingCtaUpdater === 'function') floatingCtaUpdater();
};
