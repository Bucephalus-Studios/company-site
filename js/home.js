// Home page effects: scrolling parallax on the CultGame art, and pausing the embers
// while they're off screen. Visitors who've asked their system to reduce motion get
// still art and no embers.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


// --- Parallax -------------------------------------------------------------
// The art (.cultgameArt) is taller than its frame (.cultgameArtFrame). As you scroll
// down, the art slides down inside the frame, so it moves up the screen more slowly
// than the page and seems further away: the orb shows while the frame is low on the
// screen, and the moon comes into view as it nears the top. The embers sit in the frame
// itself and move with the page, so they read as a nearer layer.
function setUpParallax() {
    const frame = document.querySelector('.cultgameArtFrame');
    const art = frame && frame.querySelector('.cultgameArt');
    if (!art) return;

    // Which part of the art shows: 0 = its top (the moon), 1 = its bottom (the orb).
    // With reduced motion on, the art stays still at this point.
    const STILL_POSITION = 0.5;
    let frameRequested = false;

    function update() {
        frameRequested = false;
        const overflow = art.offsetHeight - frame.offsetHeight;   // how far the art can travel
        if (overflow <= 0) return;

        let shown = STILL_POSITION;
        if (!reduceMotion) {
            // progress: 0 when the frame's top enters at the bottom of the screen,
            // 1 when its bottom leaves at the top
            const rect = frame.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) return;   // off screen
            const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            shown = 1 - Math.min(1, Math.max(0, progress));
        }
        art.style.transform = `translate3d(0, ${(-overflow * shown).toFixed(1)}px, 0)`;
    }

    function requestUpdate() {
        if (!frameRequested) {
            frameRequested = true;
            requestAnimationFrame(update);
        }
    }

    if (!reduceMotion) {
        window.addEventListener('scroll', requestUpdate, { passive: true });
    }
    window.addEventListener('resize', requestUpdate);
    art.querySelector('img').addEventListener('load', requestUpdate);
    requestUpdate();
}


// --- Embers ---------------------------------------------------------------
// The embers are pure CSS (assets/style.css). This just pauses them while the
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
