/* ==============================================
   INDEX.JS — Page d'accueil interactions
   ============================================== */

'use strict';

/* ==================== PARTICLES BACKGROUND ==================== */
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let particles = [];
    const PARTICLE_COUNT = 70;

    const resize = () => {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    class Particle {
        constructor() { this.reset(true); }
        reset(init = false) {
            this.x  = Math.random() * canvas.width;
            this.y  = init ? Math.random() * canvas.height : canvas.height + 10;
            this.vx = (Math.random() - 0.5) * 0.3;
            this.vy = -(Math.random() * 0.5 + 0.2);
            this.r  = Math.random() * 1.8 + 0.5;
            this.alpha = Math.random() * 0.5 + 0.1;
            this.color = Math.random() > 0.5 ? '124,58,237' : '6,182,212';
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.y < -10) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    // Draw connecting lines between close particles
    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                if (dist < 120) {
                    const alpha = (1 - dist / 120) * 0.12;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(124,58,237,${alpha})`;
                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        drawLines();
        requestAnimationFrame(animate);
    }
    animate();
}

/* ==================== TYPING EFFECT ==================== */
function initTyping() {
    const el = document.getElementById('typedText');
    if (!el) return;

    const words = [
        'Développeur Full Stack',
        'Développeur Web',
        'Passionné de Code',
        'Créateur d\'Applications',
        'Problem Solver'
    ];
    let wordIndex = 0, charIndex = 0, isDeleting = false;

    function type() {
        const word = words[wordIndex];
        el.textContent = isDeleting
            ? word.substring(0, charIndex--)
            : word.substring(0, charIndex++);

        let delay = isDeleting ? 60 : 110;

        if (!isDeleting && charIndex > word.length) {
            delay = 2000; isDeleting = true;
        } else if (isDeleting && charIndex < 0) {
            isDeleting = false; charIndex = 0;
            wordIndex = (wordIndex + 1) % words.length;
            delay = 400;
        }
        setTimeout(type, delay);
    }
    type();
}

/* ==================== STAT COUNTERS ==================== */
function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el     = entry.target;
                const target = parseInt(el.dataset.count, 10);
                if (window.RTA && window.RTA.animateCounter) {
                    window.RTA.animateCounter(el, target);
                }
                obs.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(el => obs.observe(el));
}

/* ==================== FEATURED PROJECT SLIDERS ==================== */
function initFeaturedProjectSliders() {
    const sliders = document.querySelectorAll('.featured-slider');
    if (!sliders.length) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    sliders.forEach((slider) => {
        const slides = slider.querySelectorAll('.featured-slide');
        if (slides.length < 2) return;

        let index = 0;
        const intervalMs = Number(slider.dataset.sliderInterval) || 3400;
        let timer = null;

        const showSlide = (newIndex) => {
            slides[index].classList.remove('active');
            index = (newIndex + slides.length) % slides.length;
            slides[index].classList.add('active');
        };

        const start = () => {
            if (reducedMotion || timer) return;
            timer = setInterval(() => {
                showSlide(index + 1);
            }, intervalMs);
        };

        const stop = () => {
            if (!timer) return;
            clearInterval(timer);
            timer = null;
        };

        slider.addEventListener('mouseenter', stop);
        slider.addEventListener('mouseleave', start);
        slider.addEventListener('focusin', stop);
        slider.addEventListener('focusout', start);

        start();
    });
}

/* ==================== FEATURED GALLERY MODAL ==================== */
function initFeaturedGalleryModal() {
    const modal = document.getElementById('galleryModal');
    const imageEl = document.getElementById('galleryImage');
    const captionEl = document.getElementById('galleryCaption');
    const counterEl = document.getElementById('galleryCounter');
    const closeBtn = document.getElementById('galleryCloseBtn');
    const prevBtn = document.getElementById('galleryPrevBtn');
    const nextBtn = document.getElementById('galleryNextBtn');
    const triggers = document.querySelectorAll('.featured-link[data-open-gallery="true"]');

    if (!modal || !imageEl || !closeBtn || !prevBtn || !nextBtn || !triggers.length) return;

    let gallerySlides = [];
    let currentIndex = 0;
    let lastTrigger = null;

    const render = () => {
        if (!gallerySlides.length) return;
        const current = gallerySlides[currentIndex];
        imageEl.classList.toggle('is-tall-shot', Boolean(current.isTall));
        imageEl.src = current.src;
        imageEl.alt = current.alt || 'Capture du projet';
        captionEl.textContent = current.alt || '';
        counterEl.textContent = `${currentIndex + 1} / ${gallerySlides.length}`;
    };

    const show = (indexDelta) => {
        if (!gallerySlides.length) return;
        currentIndex = (currentIndex + indexDelta + gallerySlides.length) % gallerySlides.length;
        render();
    };

    const open = (trigger) => {
        const card = trigger.closest('.featured-card');
        if (!card) return;

        const slides = card.querySelectorAll('.featured-slide');
        gallerySlides = Array.from(slides).map((slide) => ({
            src: slide.getAttribute('src') || '',
            alt: slide.getAttribute('alt') || '',
            isTall: slide.classList.contains('featured-slide-tall')
        })).filter((item) => item.src);

        if (!gallerySlides.length) return;

        currentIndex = 0;
        lastTrigger = trigger;
        render();
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('gallery-open');
        closeBtn.focus();
    };

    const close = () => {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('gallery-open');
        if (lastTrigger) lastTrigger.focus();
    };

    triggers.forEach((trigger) => {
        trigger.addEventListener('click', (event) => {
            event.preventDefault();
            open(trigger);
        });
    });

    prevBtn.addEventListener('click', () => show(-1));
    nextBtn.addEventListener('click', () => show(1));
    closeBtn.addEventListener('click', close);

    modal.addEventListener('click', (event) => {
        const closeTrigger = event.target.closest('[data-gallery-close="true"]');
        if (closeTrigger) close();
    });

    document.addEventListener('keydown', (event) => {
        if (!modal.classList.contains('is-open')) return;
        if (event.key === 'Escape') close();
        if (event.key === 'ArrowRight') show(1);
        if (event.key === 'ArrowLeft') show(-1);
    });
}

/* ==================== INIT ==================== */
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initTyping();
    initCounters();
    initFeaturedProjectSliders();
    initFeaturedGalleryModal();
});
