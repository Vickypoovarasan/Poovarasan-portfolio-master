// js/main.js
import { initCursor } from './cursor.js';
import { initTypewriter } from './typewriter.js';
import { initMotion } from './timeline.js';
import { initCinematicIntro } from './intro.js';

document.documentElement.classList.remove('no-js');

/* ---------- Split hero name into chars for stagger animation ---------- */
function splitHeroName() {
  const el = document.querySelector('.hero-name');
  if (!el) return;
  const text = el.textContent;
  el.innerHTML = '';
  text.split('').forEach((ch) => {
    const span = document.createElement('span');
    span.className = 'char';
    span.style.display = 'inline-block';
    span.textContent = ch === ' ' ? '\u00A0' : ch;
    el.appendChild(span);
  });
}

/* ---------- Mobile nav toggle ---------- */
function initNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  links.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => links.classList.remove('is-open'));
  });
}

/* ---------- Contact form (EmailJS) ---------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form || typeof emailjs === 'undefined') return;

  const btn = form.querySelector('.btn-send');
  const btnLabel = btn.querySelector('.label');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    btnLabel.textContent = 'Sending…';
    btn.disabled = true;

    emailjs.sendForm('service_vickypoovarasan2', 'template_vickypoovarasan', form)
      .then(() => {
        openPopup();
        form.reset();
      })
      .catch((err) => {
        console.error('EmailJS error:', err);
        btnLabel.textContent = 'Couldn\u2019t send \u2014 try again';
      })
      .finally(() => {
        setTimeout(() => {
          btnLabel.textContent = 'Send message';
          btn.disabled = false;
        }, 1600);
      });
  });
}

function openPopup() {
  const popup = document.getElementById('popup');
  if (!popup) return;
  popup.style.display = 'flex';
  requestAnimationFrame(() => popup.classList.add('visible'));
}

function closePopup() {
  const popup = document.getElementById('popup');
  if (!popup) return;
  popup.classList.remove('visible');
  setTimeout(() => { popup.style.display = 'none'; }, 250);
}

function initPopup() {
  const popup = document.getElementById('popup');
  const closeBtn = document.getElementById('popup-close');
  if (!popup || !closeBtn) return;

  closeBtn.addEventListener('click', closePopup);
  popup.addEventListener('click', (e) => {
    if (e.target === popup) closePopup();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePopup();
  });
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  splitHeroName();
  initNavToggle();
  initContactForm();
  initPopup();
  initCursor();

  initCinematicIntro(() => {
    initTypewriter('role-text', [
      'Java Full-Stack Developer',
      'Spring Boot & REST APIs',
      'Frontend + Database Systems',
      'Junior Software Engineer',
    ]);

    initMotion();
  });
});