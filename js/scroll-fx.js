/**
 * ==========================================================================
 * xDiciTech — Motor de Coreografía en Scroll & Control Flotante de Conversión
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
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px'
    });

    targets.forEach(el => {
        if (!el.classList.contains('is-visible')) {
            revealObserver.observe(el);
        }
    });
}

function initScrollFloatingCta() {
    const floatingBar = document.getElementById('floating-whatsapp-bar');
    const cotizadorSection = document.getElementById('cotizador');
    if (!floatingBar) return;

    let ticking = false;

    function updateFloatingState() {
        const scrollY = window.scrollY || window.pageYOffset;
        let inCotizador = false;

        if (cotizadorSection) {
            const rect = cotizadorSection.getBoundingClientRect();
            inCotizador = rect.top < window.innerHeight * 0.75 && rect.bottom > 120;
        }

        if (scrollY > 520 && !inCotizador) {
            floatingBar.classList.add('is-shown');
        } else {
            floatingBar.classList.remove('is-shown');
        }
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateFloatingState);
            ticking = true;
        }
    }, { passive: true });

    updateFloatingState();
}

// Stubs de compatibilidad para 404.html
function initWarpStarfield() {}
function handleScrollTelemetry() {}
function initSpotlightAndTilt() {}

window.observeRevealElements = observeRevealElements;
window.initScrollFloatingCta = initScrollFloatingCta;
window.initWarpStarfield = initWarpStarfield;
window.handleScrollTelemetry = handleScrollTelemetry;
window.initSpotlightAndTilt = initSpotlightAndTilt;
