/* ==============================================
   CERTIFICATIONS.JS — Page Certifications
   ============================================== */

'use strict';

const CREDENTIALS = [
    {
        id: 1,
        type: 'certification',
        title: 'Training Trainee Center',
        organization: 'Codeko.mg',
        date: '2025',
        image: 'assets/img/certification/certification_odoo.jpg'
    },
    {
        id: 2,
        type: 'diplome',
        title: 'Licence en Informatique',
        organization: 'IT University',
        date: '2024',
        image: 'assets/img/certification/licence.jpeg'
    },
    {
        id: 3,
        type: 'diplome',
        title: 'Diplôme du Baccalauréat Français',
        organization: 'La Clairefontaine de Fort-Dauphin',
        date: '2021',
        image: 'assets/img/certification/baccalaureat.jpg'
    }
];

function renderCredentials(filter = 'all') {
    const grid = document.getElementById('certGrid');
    if (!grid) return;

    const list = filter === 'all'
        ? CREDENTIALS
        : CREDENTIALS.filter(item => item.type === filter);

    if (!list.length) {
        grid.innerHTML = '<div class="cert-loading">Aucun element trouve.</div>';
        return;
    }

    grid.innerHTML = list.map((item) => `
        <article class="cert-card" data-cert-id="${item.id}">
            <div class="cert-image-wrap" data-open-cert="${item.id}" role="button" tabindex="0" aria-label="Voir ${item.title}">
                <img class="cert-image" src="${item.image}" alt="${item.title}" loading="lazy">
                <span class="cert-type ${item.type}">${item.type === 'certification' ? 'Certification' : 'Diplome'}</span>
            </div>
            <div class="cert-body">
                <h3 class="cert-title">${item.title}</h3>
                <p class="cert-org">${item.organization}</p>
                <p class="cert-meta">Obtenu en ${item.date}</p>
            </div>
        </article>
    `).join('');
}

function initFilters() {
    const buttons = document.querySelectorAll('.cert-filter');
    if (!buttons.length) return;

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            buttons.forEach((b) => b.classList.remove('active'));
            button.classList.add('active');
            renderCredentials(button.dataset.filter);
        });
    });
}

function initModal() {
    const modal = document.getElementById('certModal');
    const grid = document.getElementById('certGrid');
    const closeBtn = document.getElementById('certModalClose');
    const prevBtn = document.getElementById('certPrev');
    const nextBtn = document.getElementById('certNext');
    const imageEl = document.getElementById('certModalImage');
    const titleEl = document.getElementById('certModalTitle');
    const metaEl = document.getElementById('certModalMeta');
    const countEl = document.getElementById('certModalCount');

    if (!modal || !grid || !closeBtn || !prevBtn || !nextBtn || !imageEl || !titleEl || !metaEl || !countEl) return;

    let currentIndex = 0;

    const render = () => {
        const item = CREDENTIALS[currentIndex];
        if (!item) return;
        imageEl.src = item.image;
        imageEl.alt = item.title;
        titleEl.textContent = item.title;
        metaEl.textContent = `${item.organization} • ${item.date}`;
        countEl.textContent = `${currentIndex + 1} / ${CREDENTIALS.length}`;
    };

    const openById = (id) => {
        const index = CREDENTIALS.findIndex((item) => item.id === Number(id));
        if (index === -1) return;
        currentIndex = index;
        render();
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('cert-modal-open');
        closeBtn.focus();
    };

    const close = () => {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('cert-modal-open');
    };

    const step = (delta) => {
        currentIndex = (currentIndex + delta + CREDENTIALS.length) % CREDENTIALS.length;
        render();
    };

    grid.addEventListener('click', (event) => {
        const trigger = event.target.closest('[data-open-cert]');
        if (!trigger) return;
        openById(trigger.dataset.openCert);
    });

    grid.addEventListener('keydown', (event) => {
        const trigger = event.target.closest('[data-open-cert]');
        if (!trigger) return;
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openById(trigger.dataset.openCert);
        }
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => step(-1));
    nextBtn.addEventListener('click', () => step(1));

    modal.addEventListener('click', (event) => {
        if (event.target.closest('[data-cert-close="true"]')) close();
    });

    document.addEventListener('keydown', (event) => {
        if (!modal.classList.contains('is-open')) return;
        if (event.key === 'Escape') close();
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderCredentials('all');
    initFilters();
    initModal();
});
