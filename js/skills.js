/* ==============================================
   SKILLS.JS — Page Compétences interactions
   ============================================== */

'use strict';

/* ==================== SKILL BARS ANIMATION ==================== */
function initSkillBars() {
    const items = document.querySelectorAll('.skill-bar-item');
    if (!items.length) return;

    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const item    = entry.target;
                const fill    = item.querySelector('.skill-bar-fill');
                const percent = fill ? fill.dataset.percent : null;
                if (fill && percent) {
                    setTimeout(() => {
                        fill.style.width = percent + '%';
                        item.classList.add('animated');
                    }, 120);
                }
                obs.unobserve(item);
            }
        });
    }, { threshold: 0.3 });

    items.forEach(item => obs.observe(item));
}

/* ==================== OVERVIEW COUNTERS ==================== */
function initOverviewCounters() {
    const nums = document.querySelectorAll('.overview-num[data-count]');
    if (!nums.length) return;

    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                if (window.RTA && window.RTA.animateCounter) {
                    window.RTA.animateCounter(el, parseInt(el.dataset.count, 10));
                } else {
                    el.textContent = el.dataset.count + (el.dataset.suffix || '');
                }
                obs.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    nums.forEach(el => obs.observe(el));
}

/* ==================== TECH PILLS HOVER FX ==================== */
function initTechPills() {
    document.querySelectorAll('.tech-pill').forEach(pill => {
        pill.addEventListener('mouseenter', () => {
            pill.style.setProperty('--glow', `0 0 20px rgba(124,58,237,0.4)`);
        });
    });
}

/* ==================== INIT ==================== */
document.addEventListener('DOMContentLoaded', () => {
    initSkillBars();
    initOverviewCounters();
    initTechPills();
});
