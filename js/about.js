/* ==============================================
   ABOUT.JS — Page À propos interactions
   ============================================== */

'use strict';

/* ==================== TIMELINE ANIMATION ==================== */
function initTimeline() {
    const items = document.querySelectorAll('.timeline-content');
    if (!items.length) return;

    const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, i * 120);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    items.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        obs.observe(item);
    });
}

/* ==================== LANGUAGE BAR ANIMATION ==================== */
function initLanguageBars() {
    const bars = document.querySelectorAll('.lang-bar-fill');
    if (!bars.length) return;

    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                bar.style.width = bar.dataset.width || '0%';
                obs.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    bars.forEach(bar => {
        const target = bar.dataset.width;
        bar.style.width = '0%';
        obs.observe(bar);
    });
}

/* ==================== INIT ==================== */
document.addEventListener('DOMContentLoaded', () => {
    initTimeline();
    initLanguageBars();
});
