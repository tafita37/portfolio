/* ==============================================
   EXPERIENCE.JS — Page Expériences interactions
   ============================================== */

'use strict';

/* ==================== TIMELINE ANIMATION ==================== */
function initExperienceTimeline() {
    const items = document.querySelectorAll('.timeline-item');
    if (!items.length) return;

    const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate-on-scroll');
                }, i * 100);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    items.forEach(item => {
        obs.observe(item);
    });
}

/* ==================== INIT ==================== */
document.addEventListener('DOMContentLoaded', () => {
    initExperienceTimeline();
});

// Re-init on page load
window.addEventListener('load', () => {
    initExperienceTimeline();
});
