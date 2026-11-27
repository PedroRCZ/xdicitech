/**
 * ==========================================================================
 * xDiciTech - Motor Sobrio de Aparición en Scroll
 * Archivo: js/scroll-fx.js
 * ==========================================================================
 */

let revealObserver = null;

function observeRevealElements() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll('[data-reveal]');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        targets.forEach(el => el.classList.add('is-visible'));
        return;
    }

    if (revealObserver) {
        revealObserver.disconnect();
    }

    revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -32px 0px'
    });

    targets.forEach(el => {
        if (!el.classList.contains('is-visible')) {
            revealObserver.observe(el);
        }
    });
}

// Mantener stubs seguros por compatibilidad con 404.html
function initWarpStarfield() {}
function handleScrollTelemetry() {}
function initSpotlightAndTilt() {}

window.observeRevealElements = observeRevealElements;
window.initWarpStarfield = initWarpStarfield;
window.handleScrollTelemetry = handleScrollTelemetry;
window.initSpotlightAndTilt = initSpotlightAndTilt;
