// CultGame banner effects (_includes/cultgame-hero.html, on the home and CultGame pages):
// scrolling parallax on the key art, and pausing the embers
// while they're off screen. Visitors who've asked their system to reduce motion get
// still art and no embers.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


// --- Parallax -------------------------------------------------------------
// The whole key art (.cultgameArt) drifts down a little as you scroll down, so it moves
// up the screen more slowly than the page and seems further away. The embers sit in the
// frame itself and move with the page, so they read as a nearer layer.
function setUpParallax() {
    const frame = document.querySelector('.cultgameArtFrame');
    const art = frame && frame.querySelector('.cultgameArt');
    if (!art || reduceMotion) return;

    const DRIFT = 0.12;   // how far the art drifts across the whole scroll, as a share of its height
    let frameRequested = false;

    function update() {
        frameRequested = false;
        const rect = frame.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;   // off screen
        // progress: 0 when the frame's top enters at the bottom of the screen,
        // 1 when its bottom leaves at the top; the art sits in place at the midpoint
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const offset = (progress - 0.5) * DRIFT * rect.height;
        art.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    }

    function requestUpdate() {
        if (!frameRequested) {
            frameRequested = true;
            requestAnimationFrame(update);
        }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    art.querySelector('img').addEventListener('load', requestUpdate);
    requestUpdate();
}


// --- Embers ---------------------------------------------------------------
// The embers are pure CSS (assets/css/style.css). This just pauses them while the
// banner is scrolled out of view so they don't use the CPU for nothing.
function setUpEmbers() {
    const embers = document.querySelector('.cultgameEmbers');
    if (!embers || reduceMotion || !('IntersectionObserver' in window)) return;

    new IntersectionObserver(([entry]) => {
        embers.classList.toggle('paused', !entry.isIntersecting);
    }).observe(embers);
}


document.addEventListener('DOMContentLoaded', () => {
    setUpParallax();
    setUpEmbers();
});
