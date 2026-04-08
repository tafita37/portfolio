/* ==============================================
   COMMON.JS — Scripts partagés
    Navbar, avatars, animations on scroll
   ============================================== */

'use strict';

/* ==================== THEME TOGGLE ==================== */
function initThemeToggle() {
    const THEME_KEY = 'rta_theme';
    const root = document.documentElement;
    const toggleBtn = document.getElementById('themeToggle');

    const applyTheme = (theme) => {
        root.setAttribute('data-theme', theme);
    };

    const updateToggleUi = (theme) => {
        if (!toggleBtn) return;
        const isLight = theme === 'light';
        const iconEl = toggleBtn.querySelector('.theme-toggle-icon');
        const textEl = toggleBtn.querySelector('.theme-toggle-text');

        if (iconEl) iconEl.textContent = isLight ? '☀️' : '🌙';
        if (textEl) textEl.textContent = isLight ? 'Clair' : 'Sombre';

        toggleBtn.setAttribute('aria-pressed', String(isLight));
        toggleBtn.setAttribute('title', isLight ? 'Activer le thème sombre' : 'Activer le thème clair');
        toggleBtn.setAttribute('aria-label', isLight ? 'Basculer vers le thème sombre' : 'Basculer vers le thème clair');
    };

    const savedTheme = localStorage.getItem(THEME_KEY);
    const initialTheme = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'light';
    applyTheme(initialTheme);
    updateToggleUi(initialTheme);

    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
        applyTheme(nextTheme);
        localStorage.setItem(THEME_KEY, nextTheme);
        updateToggleUi(nextTheme);
    });
}

/* ==================== NAVBAR ==================== */
function initNavbar() {
    const navbar   = document.getElementById('navbar');
    const hamburger= document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    // Scroll effect
    const onScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 30);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Hamburger toggle
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('open');
            document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
        });

        // Close on link click (mobile)
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('open');
                document.body.style.overflow = '';
            });
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }

    // Active link detection
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href') || '';
        const isActive = href === currentPage ||
                         (currentPage === '' && href === 'index.html') ||
                         (currentPage === 'index.html' && href === 'index.html');
        link.classList.toggle('active', isActive);
    });
}

/* ==================== DEFAULT AVATARS ==================== */
function initDefaultAvatars() {
    const defaultPhoto = 'assets/img/profile-pic.jpg';
    document.querySelectorAll('.nav-avatar').forEach((avatar) => {
        const img = avatar.querySelector('.nav-avatar-img');
        const ph = avatar.querySelector('.nav-avatar-placeholder');
        if (!img) return;

        if (!img.getAttribute('src')) img.src = defaultPhoto;
        img.classList.add('visible');
        if (ph) ph.style.display = 'none';
    });
}

window.RTA = window.RTA || {};

/* ==================== SCROLL ANIMATIONS ==================== */
function initScrollAnimations() {
    const els = document.querySelectorAll('.animate-on-scroll');
    if (!els.length) return;

    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    els.forEach(el => obs.observe(el));
}

/* ==================== COUNTER ANIMATION ==================== */
window.RTA.animateCounter = (el, target, duration = 1500) => {
    const start    = performance.now();
    const startVal = 0;
    const update   = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const val = Math.round(startVal + (target - startVal) * easeOut(progress));
        el.textContent = val + (el.dataset.suffix || '');
        if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
};
function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

/* ==================== INIT ==================== */
document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initNavbar();
    initDefaultAvatars();
    initScrollAnimations();
});
