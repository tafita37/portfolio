/* ==============================================
   PROJECTS.JS — Page Projets interactions
   ============================================== */

'use strict';

/* ==================== PROJECT DATA ==================== */
const PROJECTS = [
    {
        id: 1,
        category: 'web',
        title: 'Portfolio Personnel',
        desc: 'Portfolio responsive multi-pages avec animations fluides et thème sombre élégant.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        bgGradient: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.2))',
        status: 'completed',
        links: { demo: 'index.html', github: 'https://github.com/tafita37/portfolio' },
        screenshots: [
            {
                src: 'assets/img/projects/portfolio/index.jpeg',
                alt: 'Accueil'
            },
            {
                src: 'assets/img/projects/portfolio/about.jpeg',
                alt: 'À propos'
            },
            {
                src: 'assets/img/projects/portfolio/projets.jpeg',
                alt: 'Projets'
            },
            {
                src: 'assets/img/projects/portfolio/skills.jpeg',
                alt: 'Compétences'
            },
            {
                src: 'assets/img/projects/portfolio/certifications.png',
                alt: 'Certifications'
            },
            {
                src: 'assets/img/projects/portfolio/contact.jpeg',
                alt: 'Contact'
            },
        ]
    },
    {
        id: 2,
        category: 'web',
        title: 'Application de gestion de proposition commerciale',
        desc: 'Application Django pour l\'automatisation des devis : génération PDF, historique par client, import Excel, dashboard statistique par commercial, et gestion des droits utilisateurs.',
        tags: ['Django', 'PostgreSQL','HTML', 'CSS', 'JavaScript'],
        bgGradient: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.2))',
        status: 'progress',
        links: { github: 'https://github.com/tafita37/VienneProposals' },
        screenshots: [
            {
                src: 'assets/img/projects/vienne_agencement/catalogue.png',
                alt: 'Catalogue des produits'
            },
            {
                src: 'assets/img/projects/vienne_agencement/facture.jpeg',
                alt: 'Facture en PDF'
            },
            {
                src: 'assets/img/projects/vienne_agencement/import_excel.jpeg',
                alt: 'Import Excel'
            }
        ]
    },
    {
        id: 3,
        category: 'web',
        title: 'GaraGasy',
        desc: 'Application de gestion de tâches collaborative avec drag & drop et notifications en temps réel.',
        tags: ['MongoDB', 'Express.js','Angular', 'Node.js', 'TypeScript'],
        bgGradient: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.2))',
        status: 'progress',
        links: { 
            github: 'https://github.com/tafita37/m1p12mean-Tafita-Antsa', 
            demo: 'https://m1p12mean-tafita-antsa.netlify.app/' 
        },
        screenshots: [
            {
                src: 'assets/img/projects/GaraGasy/landing_page.jpeg',
                alt: 'Landing Page'
            },
            {
                src: 'assets/img/projects/GaraGasy/rdv.jpeg',
                alt: 'Rendez-vous'
            },
            {
                src: 'assets/img/projects/GaraGasy/avancement.jpeg',
                alt: 'Avancement'
            }, 
            {
                src: 'assets/img/projects/GaraGasy/avancement_detail.jpeg',
                alt: 'Détail Avancement'
            }, 
            {
                src: 'assets/img/projects/GaraGasy/performance.jpeg',
                alt: 'Performance'
            }, 
            {
                src: 'assets/img/projects/GaraGasy/login.jpeg',
                alt: 'Login'
            }
        ]
    }
];

/* ==================== RENDER PROJECTS ==================== */
function renderProjects(filter = 'all') {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    const filtered = filter === 'all'
        ? PROJECTS
        : PROJECTS.filter(p => p.category === filter);

    grid.innerHTML = '';

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="no-results">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <p>Aucun projet dans cette catégorie.</p>
        </div>`;
        return;
    }

    filtered.forEach((p, i) => {
        const statusMap = {
            completed: { cls: 'status-completed', label: 'Terminé' },
            progress:  { cls: 'status-progress',  label: 'En cours' },
            concept:   { cls: 'status-concept',   label: 'Concept' }
        };
        const { cls, label } = statusMap[p.status] || statusMap.concept;
        const hasDemoLink = Boolean(p.links?.demo && p.links.demo !== '#');

        const card = document.createElement('article');
        card.className = 'project-card animate-on-scroll';
        card.style.transitionDelay = `${i * 0.07}s`;
        card.dataset.category = p.category;
        card.dataset.projectId = String(p.id);
        card.innerHTML = `
            <div class="project-img">
                <div class="project-img-bg" style="position:absolute;inset:0;background:${p.bgGradient};"></div>
                ${renderScreenshotSlides(p.screenshots || [], p.title)}
                <div class="project-img-overlay">
                    ${hasDemoLink ? `
                    <a href="${p.links.demo}" class="project-img-btn" target="_blank" rel="noopener">
                        <svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        Démo
                    </a>` : ''}
                    <a href="${p.links.github}" class="project-img-btn" target="_blank" rel="noopener">
                        <svg viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                        Code
                    </a>
                </div>
                <span class="project-status ${cls}">${label}</span>
            </div>
            <div class="project-body">
                <div class="project-category">${categoryLabel(p.category)}</div>
                <h3 class="project-title">${p.title}</h3>
                <p class="project-desc">${p.desc}</p>
                <div class="project-tags">
                    ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
                </div>
                <div class="project-links">
                    ${hasDemoLink ? `
                    <a href="${p.links.demo}" class="project-link primary" target="_blank" rel="noopener">
                        <svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        Démo
                    </a>` : ''}
                    <a href="${p.links.github}" class="project-link" target="_blank" rel="noopener">
                        <svg viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                        GitHub
                    </a>
                </div>
            </div>`;

        const projectImg = card.querySelector('.project-img');
        if (projectImg && p.screenshots && p.screenshots.length) {
            projectImg.classList.add('project-img-clickable');
            projectImg.tabIndex = 0;
            projectImg.setAttribute('role', 'button');
            projectImg.setAttribute('aria-label', `Ouvrir la galerie de ${p.title}`);
            projectImg.dataset.projectId = String(p.id);
        }

        grid.appendChild(card);
    });

    // Re-trigger scroll animations
    requestAnimationFrame(() => {
        if (window.RTA && window.RTA.refreshAnimations) {
            window.RTA.refreshAnimations();
        } else {
            // Simple fallback trigger
            const newEls = grid.querySelectorAll('.animate-on-scroll');
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
            }, { threshold: 0.08 });
            newEls.forEach(el => obs.observe(el));
        }
    });
}

function renderScreenshotSlides(screenshots, title) {
    if (!screenshots.length) {
        return `<div class="project-img-placeholder">${title}</div>`;
    }

    const slides = screenshots.map((shot, index) => `
        <img class="project-slide ${index === 0 ? 'active' : ''}"
             src="${shot.src}"
             alt="${shot.alt}"
             loading="lazy">
    `).join('');

    return `<div class="project-slider" data-project-slider data-project-title="${title}">${slides}</div>`;
}

function initProjectSlides() {
    const sliders = document.querySelectorAll('[data-project-slider]');
    if (!sliders.length) return;

    sliders.forEach((slider) => {
        const slides = slider.querySelectorAll('.project-slide');
        if (slides.length < 2) return;

        let index = 0;
        const intervalMs = 3000;
        let timer = null;

        const showSlide = (nextIndex) => {
            slides[index].classList.remove('active');
            index = (nextIndex + slides.length) % slides.length;
            slides[index].classList.add('active');
        };

        const start = () => {
            if (timer) return;
            timer = setInterval(() => showSlide(index + 1), intervalMs);
        };

        const stop = () => {
            if (!timer) return;
            clearInterval(timer);
            timer = null;
        };

        slider.closest('.project-img')?.addEventListener('mouseenter', stop);
        slider.closest('.project-img')?.addEventListener('mouseleave', start);
        start();
    });
}

function categoryLabel(cat) {
    return { web: 'Développement Web', app: 'Application', api: 'API & Backend', mobile: 'Mobile' }[cat] || cat;
}

/* ==================== FILTER TABS ==================== */
function initFilters() {
    const btns = document.querySelectorAll('.filter-btn');
    if (!btns.length) return;

    // Set counts
    const counts = { all: PROJECTS.length };
    PROJECTS.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
    btns.forEach(btn => {
        const cat = btn.dataset.filter;
        const countEl = btn.querySelector('.filter-count');
        if (countEl && counts[cat] !== undefined) countEl.textContent = counts[cat];
    });

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProjects(btn.dataset.filter);
        });
    });
}

/* ==================== PROJECT GALLERY MODAL ==================== */
function initProjectGallery() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    let currentProject = null;
    let currentIndex = 0;

    const modal = document.createElement('div');
    modal.className = 'project-gallery-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
        <div class="project-gallery-backdrop" data-gallery-close="true"></div>
        <div class="project-gallery-dialog" role="dialog" aria-modal="true" aria-label="Galerie projet">
            <button class="project-gallery-close" type="button" aria-label="Fermer">✕</button>
            <button class="project-gallery-nav project-gallery-prev" type="button" aria-label="Image précédente">❮</button>
            <div class="project-gallery-stage">
                <img class="project-gallery-image" src="" alt="Capture du projet">
                <p class="project-gallery-caption"></p>
                <p class="project-gallery-counter"></p>
            </div>
            <button class="project-gallery-nav project-gallery-next" type="button" aria-label="Image suivante">❯</button>
        </div>
    `;
    document.body.appendChild(modal);

    const imageEl = modal.querySelector('.project-gallery-image');
    const captionEl = modal.querySelector('.project-gallery-caption');
    const counterEl = modal.querySelector('.project-gallery-counter');
    const closeBtn = modal.querySelector('.project-gallery-close');
    const prevBtn = modal.querySelector('.project-gallery-prev');
    const nextBtn = modal.querySelector('.project-gallery-next');

    const projectsById = new Map(PROJECTS.map(project => [String(project.id), project]));

    const render = () => {
        if (!currentProject || !currentProject.screenshots || !currentProject.screenshots.length) return;
        const shot = currentProject.screenshots[currentIndex];
        imageEl.src = shot.src;
        imageEl.alt = shot.alt || currentProject.title;
        captionEl.textContent = shot.alt || currentProject.title;
        counterEl.textContent = `${currentIndex + 1} / ${currentProject.screenshots.length}`;
    };

    const open = (projectId) => {
        const project = projectsById.get(String(projectId));
        if (!project || !project.screenshots || !project.screenshots.length) return;
        currentProject = project;
        currentIndex = 0;
        render();
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('project-gallery-open');
        closeBtn.focus();
    };

    const close = () => {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('project-gallery-open');
    };

    const step = (delta) => {
        if (!currentProject || !currentProject.screenshots.length) return;
        currentIndex = (currentIndex + delta + currentProject.screenshots.length) % currentProject.screenshots.length;
        render();
    };

    grid.addEventListener('click', (event) => {
        const trigger = event.target.closest('.project-gallery-trigger');
        if (!trigger) return;
        event.preventDefault();
        open(trigger.dataset.projectId);
    });

    grid.addEventListener('click', (event) => {
        const clickableImage = event.target.closest('.project-img-clickable');
        if (!clickableImage) return;
        open(clickableImage.dataset.projectId);
    });

    grid.addEventListener('keydown', (event) => {
        const clickableImage = event.target.closest('.project-img-clickable');
        if (!clickableImage) return;
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            open(clickableImage.dataset.projectId);
        }
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => step(-1));
    nextBtn.addEventListener('click', () => step(1));

    modal.addEventListener('click', (event) => {
        if (event.target.closest('[data-gallery-close="true"]')) close();
    });

    document.addEventListener('keydown', (event) => {
        if (!modal.classList.contains('is-open')) return;
        if (event.key === 'Escape') close();
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
    });
}

/* ==================== INIT ==================== */
document.addEventListener('DOMContentLoaded', () => {
    renderProjects('all');
    initFilters();
    initProjectSlides();
    initProjectGallery();
});
