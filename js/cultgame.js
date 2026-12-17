// CultGame page: the gameplay clips in Key Features (_includes/feature-clip.html) play
// like moving screenshots while they're on screen, and pause when scrolled away. Each
// clip only starts downloading the first time it comes into view.
// Visitors who've asked their system to reduce motion see the still poster, with
// player controls to start a clip themselves.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('DOMContentLoaded', () => {
    const clips = document.querySelectorAll('.featureClip');

    if (reduceMotion || !('IntersectionObserver' in window)) {
        for (const clip of clips) clip.controls = true;
        return;
    }

    // Plays once at least 40% of a clip is visible
    const observer = new IntersectionObserver(entries => {
        for (const { target: clip, isIntersecting } of entries) {
            if (isIntersecting) {
                clip.play().catch(() => { clip.controls = true; });   // e.g. autoplay blocked
            } else {
                clip.pause();
            }
        }
    }, { threshold: 0.4 });

    for (const clip of clips) observer.observe(clip);
});
