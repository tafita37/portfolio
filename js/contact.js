/* ==============================================
   CONTACT.JS — Page Contact interactions
   ============================================== */

'use strict';

/* ==================== SUBJECT PILLS ==================== */
function initSubjectPills() {
    const pills   = document.querySelectorAll('.subject-pill');
    const hidden  = document.getElementById('subjectInput');
    if (!pills.length) return;

    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            pills.forEach(p => p.classList.remove('selected'));
            pill.classList.add('selected');
            if (hidden) hidden.value = pill.dataset.value;
        });
    });
}

/* ==================== FORM VALIDATION ==================== */
function validateField(input) {
    const group   = input.closest('.form-group');
    const errorEl = group ? group.querySelector('.form-error') : null;
    let valid = true, msg = '';

    if (input.required && !input.value.trim()) {
        valid = false; msg = 'Ce champ est requis.';
    } else if (input.type === 'email' && input.value.trim()) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!re.test(input.value.trim())) { valid = false; msg = 'Adresse e-mail invalide.'; }
    } else if (input.minLength > 0 && input.value.trim().length < input.minLength) {
        valid = false; msg = `Minimum ${input.minLength} caractères.`;
    }

    if (group) group.classList.toggle('has-error', !valid);
    if (errorEl) errorEl.textContent = msg;
    input.classList.toggle('error', !valid);
    input.classList.toggle('success', valid && input.value.trim() !== '');
    return valid;
}

/* ==================== FORM SUBMIT ==================== */
function initContactForm() {
    const form   = document.getElementById('contactForm');
    const msgOk  = document.getElementById('formSuccess');
    const msgErr = document.getElementById('formError');
    const submitBtn = form ? form.querySelector('.form-submit-btn') : null;

    if (!form) return;

    // Real-time validation
    form.querySelectorAll('[required]').forEach(input => {
        input.addEventListener('blur',  () => validateField(input));
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) validateField(input);
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const inputs = form.querySelectorAll('[required]');
        let allValid = true;
        inputs.forEach(input => { if (!validateField(input)) allValid = false; });
        if (!allValid) return;

        // Simulate sending (no backend)
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Envoi en cours…'; }

        setTimeout(() => {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = `<svg viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Envoyer le message`;
            }
            if (msgOk) { msgOk.classList.add('show'); }
            form.reset();
            form.querySelectorAll('.success, .error').forEach(el => el.classList.remove('success','error'));
            document.querySelectorAll('.subject-pill').forEach(p => p.classList.remove('selected'));
            setTimeout(() => { if (msgOk) msgOk.classList.remove('show'); }, 6000);
        }, 1400);
    });
}

/* ==================== FAQ ACCORDION ==================== */
function initFAQ() {
    document.querySelectorAll('.faq-card').forEach(card => {
        card.addEventListener('click', () => {
            const isOpen = card.classList.contains('open');
            document.querySelectorAll('.faq-card.open').forEach(c => c.classList.remove('open'));
            if (!isOpen) card.classList.add('open');
        });
    });
}

/* ==================== INIT ==================== */
document.addEventListener('DOMContentLoaded', () => {
    initSubjectPills();
    initContactForm();
    initFAQ();
});
