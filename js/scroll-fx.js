/**
 * ==========================================================================
 * xDiciTech — Motion Engine (3D Jack Reference Choreography)
 * Magnet Hero Follow · Counter-Scrolling Marquee · Scrub Text · Sticky Stack
 * Archivo: js/scroll-fx.js
 * ==========================================================================
 */

let revealObserver = null;
let cornerObserver = null;
let floatingCtaUpdater = null;

function isReducedMotionPreferred() {
    if (typeof window.prefersReducedMotion === 'function') {
        return window.prefersReducedMotion();
    }
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function isFinePointerDesktop() {
    return Boolean(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
}

/* --------------------------------------------------------------------------
   1. SCROLL REVEAL & 4-CORNER LATERAL FLY-IN
   -------------------------------------------------------------------------- */
function revealVisibleTargets() {
    const targets = document.querySelectorAll('[data-reveal]:not(.is-visible), [data-corner-reveal]:not(.is-visible)');
    if (!targets.length) return;

    const vh = window.innerHeight || document.documentElement.clientHeight || 900;
    targets.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 120) {
            el.classList.add('is-visible');
            if (revealObserver) revealObserver.unobserve(el);
            if (cornerObserver) cornerObserver.unobserve(el);
        }
    });
}

function observeRevealElements() {
    const targets = document.querySelectorAll('[data-reveal], [data-corner-reveal]');

    if (isReducedMotionPreferred() || !('IntersectionObserver' in window)) {
        targets.forEach(el => el.classList.add('is-visible'));
        return;
    }

    if (revealObserver) revealObserver.disconnect();
    if (cornerObserver) cornerObserver.disconnect();

    revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.01, rootMargin: '120px 0px 120px 0px' });

    targets.forEach(el => {
        if (!el.classList.contains('is-visible')) {
            revealObserver.observe(el);
        }
    });

    revealVisibleTargets();
    window.requestAnimationFrame(revealVisibleTargets);

    if (!window.__xdiciRevealScrollBound) {
        window.__xdiciRevealScrollBound = true;
        let ticking = false;
        const onChange = () => {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(() => {
                    revealVisibleTargets();
                    ticking = false;
                });
            }
        };
        window.addEventListener('scroll', onChange, { passive: true });
        window.addEventListener('resize', onChange, { passive: true });
    }
}

/* --------------------------------------------------------------------------
   2. HERO MAGNETIC CURSOR FOLLOW (SPRING-LERP 3D CHARACTER MAGNET)
   -------------------------------------------------------------------------- */
function initHeroMagnet() {
    if (!isFinePointerDesktop() || isReducedMotionPreferred()) return;
    const magnet = document.getElementById('hero-magnet');
    const hero = document.getElementById('hero');
    if (!magnet || !hero) return;

    const padding = 200;
    const strength = 3.6;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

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
        const rect = magnet.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;

        const withinX = Math.abs(dx) < rect.width / 2 + padding;
        const withinY = Math.abs(dy) < rect.height / 2 + padding;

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

    let ticking = false;

    const updateMarquee = () => {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        if (rect.bottom >= -200 && rect.top <= vh + 200) {
            const sectionTop = window.scrollY + rect.top;
            const offset = (window.scrollY - sectionTop + vh) * 0.26;
            row1.style.transform = `translate3d(${offset - 360}px, 0, 0)`;
            row2.style.transform = `translate3d(${-(offset - 120)}px, 0, 0)`;
        }
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateMarquee);
        }
    }, { passive: true });

    window.addEventListener('resize', updateMarquee, { passive: true });
    updateMarquee();
}

/* --------------------------------------------------------------------------
   4. ABOUT CHARACTER-BY-CHARACTER SCROLL SCRUB (REFERENCE ANIMATEDTEXT)
   -------------------------------------------------------------------------- */
function initAboutScrubText() {
    const el = document.getElementById('about-scrub-text');
    const section = document.getElementById('estudio');
    if (!el || !section) return;

    if (isReducedMotionPreferred()) return;

    const rawText = el.textContent.trim().replace(/\s+/g, ' ');
    const words = rawText.split(' ');
    const charSpans = [];

    el.textContent = '';
    words.forEach((word, wIdx) => {
        const wordWrap = document.createElement('span');
        wordWrap.style.display = 'inline-block';
        wordWrap.style.whiteSpace = 'nowrap';

        for (let i = 0; i < word.length; i++) {
            const ch = document.createElement('span');
            ch.className = 'scrub-char';
            ch.textContent = word[i];
            wordWrap.appendChild(ch);
            charSpans.push(ch);
        }

        el.appendChild(wordWrap);
        if (wIdx < words.length - 1) {
            el.appendChild(document.createTextNode(' '));
        }
    });

    const total = charSpans.length;
    let ticking = false;

    const updateScrub = () => {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const start = vh * 0.85;
        const end = vh * 0.18;
        const rawProgress = (start - rect.top) / Math.max(start - end + rect.height * 0.35, 1);
        const progress = Math.min(Math.max(rawProgress, 0), 1);
        const litCount = Math.floor(progress * total);

        for (let i = 0; i < total; i++) {
            charSpans[i].style.opacity = i <= litCount ? '1' : '0.2';
        }
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateScrub);
        }
    }, { passive: true });

    window.addEventListener('resize', updateScrub, { passive: true });
    updateScrub();
}

/* --------------------------------------------------------------------------
   5. PROJECTS STICKY CARD-STACKING SCALE-DOWN
   -------------------------------------------------------------------------- */
let stackScrollBound = false;

function updateStickyStackCards() {
    const cards = Array.from(document.querySelectorAll('.stack-card'));
    if (!cards.length) return;

    const isDesktopStack = window.innerWidth >= 768 && !isReducedMotionPreferred();
    if (!isDesktopStack) {
        cards.forEach(c => { c.style.transform = ''; });
        return;
    }

    const total = cards.length;
    const vh = window.innerHeight || 800;

    cards.forEach((card, index) => {
        const slot = card.parentElement;
        if (!slot) return;
        const nextSlot = cards[index + 1]?.parentElement;
        if (!nextSlot) {
            card.style.transform = 'scale(1)';
            return;
        }

        const nextRect = nextSlot.getBoundingClientRect();
        const progress = Math.min(Math.max((vh - nextRect.top) / (vh * 0.78), 0), 1);
        const targetScale = 1 - (total - 1 - index) * 0.03;
        const currentScale = 1 - (1 - targetScale) * progress;
        card.style.transform = `scale(${currentScale.toFixed(4)})`;
    });
}

function initStickyStackCards() {
    updateStickyStackCards();
    if (stackScrollBound) return;
    stackScrollBound = true;

    let ticking = false;
    const onScroll = () => {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(() => {
                updateStickyStackCards();
                ticking = false;
            });
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
}

/* --------------------------------------------------------------------------
   6. SCROLL PROGRESS BAR & FLOATING WHATSAPP CTA
   -------------------------------------------------------------------------- */
function initScrollProgress() {
    const bar = document.getElementById('scroll-progress-bar');
    if (!bar) return;

    let ticking = false;
    const updateProgress = () => {
        const scrollY = window.scrollY || window.pageYOffset || 0;
        const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        const ratio = Math.min(Math.max(scrollY / maxScroll, 0), 1);
        bar.style.transform = `scaleX(${ratio})`;
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateProgress);
        }
    }, { passive: true });

    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
}

function initScrollFloatingCta() {
    const floatingBar = document.getElementById('floating-whatsapp-bar');
    const cotizadorSection = document.getElementById('cotizador');
    const footerSection = document.querySelector('footer');
    if (!floatingBar) return;

    let ticking = false;
    let isCotizadorVisible = false;
    let isFooterVisible = false;

    function updateFloatingState() {
        const scrollY = window.scrollY || window.pageYOffset || 0;
        const mobileMenu = document.getElementById('mobile-menu');
        const isMenuOpen = Boolean(mobileMenu && !mobileMenu.hasAttribute('hidden') && mobileMenu.classList.contains('is-open'));
        const isDialogOpen = Boolean(document.querySelector('dialog[open]'));

        const shouldShow = scrollY > 520 && !isCotizadorVisible && !isFooterVisible && !isMenuOpen && !isDialogOpen;
        floatingBar.classList.toggle('is-shown', shouldShow);
        ticking = false;
    }

    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.target === cotizadorSection) isCotizadorVisible = entry.isIntersecting;
                if (entry.target === footerSection) isFooterVisible = entry.isIntersecting;
            });
            updateFloatingState();
        }, { threshold: 0.05 });

        if (cotizadorSection) sectionObserver.observe(cotizadorSection);
        if (footerSection) sectionObserver.observe(footerSection);
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateFloatingState);
        }
    }, { passive: true });

    floatingCtaUpdater = updateFloatingState;
    window.updateFloatingCtaVisibility = updateFloatingState;
    updateFloatingState();
}

window.observeRevealElements = observeRevealElements;
window.initHeroMagnet = initHeroMagnet;
window.initDualMarqueeScroll = initDualMarqueeScroll;
window.initAboutScrubText = initAboutScrubText;
window.initStickyStackCards = initStickyStackCards;
window.initScrollProgress = initScrollProgress;
window.initScrollFloatingCta = initScrollFloatingCta;
window.updateFloatingCtaVisibility = () => {
    if (typeof floatingCtaUpdater === 'function') floatingCtaUpdater();
};
