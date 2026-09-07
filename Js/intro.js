// js/intro.js
// Full-screen cinematic title sequence: letterbox bars, film grain,
// a desaturated Ken Burns photo pull, and the name building in like
// a film credit. Plays once per session; skippable; respects
// prefers-reduced-motion.

const SESSION_KEY = 'intro_seen_v1';

function buildTitleChars(el) {
  const text = el.textContent;
  el.innerHTML = '';
  text.split('').forEach((ch) => {
    const span = document.createElement('span');
    span.className = 'char';
    span.textContent = ch === ' ' ? '\u00A0' : ch;
    el.appendChild(span);
  });
}

export function initCinematicIntro(onComplete) {
  const overlay = document.getElementById('cinematic-intro');
  if (!overlay) { onComplete(); return; }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const alreadySeen = sessionStorage.getItem(SESSION_KEY) === '1';

  const finish = () => {
    overlay.style.display = 'none';
    document.documentElement.classList.remove('intro-active');
    onComplete();
  };

  if (reduced || alreadySeen || typeof gsap === 'undefined') {
    finish();
    return;
  }

  sessionStorage.setItem(SESSION_KEY, '1');
  document.documentElement.classList.add('intro-active');

  const titleEl = overlay.querySelector('.intro-title');
  buildTitleChars(titleEl);

  const skipBtn = overlay.querySelector('.intro-skip');

  const tl = gsap.timeline({
    defaults: { ease: 'power2.out' },
    onComplete: finish,
  });

  tl.set(overlay, { display: 'flex' })
    .to('.intro-letterbox.top', { y: '0%', duration: 0.7, ease: 'power3.out' })
    .to('.intro-letterbox.bottom', { y: '0%', duration: 0.7, ease: 'power3.out' }, '<')
    .to('.intro-grain', { opacity: 0.05, duration: 0.5 }, '<')
    .to(skipBtn, { opacity: 1, duration: 0.5 }, '<0.3')

    .to('.intro-kicker', { opacity: 1, duration: 0.5 })
    .to('.intro-photo-wrap', { opacity: 1, duration: 1.1 }, '-=0.2')
    .to('.intro-photo-wrap img', { scale: 1, duration: 2.4, ease: 'power1.out' }, '-=1.0')
    .to('.intro-kicker', { opacity: 0, duration: 0.4 }, '+=0.3')

    .to('.intro-title .char', {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.045,
      ease: 'power2.out',
    }, '-=0.2')
    .to('.intro-rule', { width: '64px', duration: 0.5 }, '-=0.1')
    .to('.intro-subtitle', { opacity: 1, duration: 0.6 }, '-=0.1')

    .to({}, { duration: 1.1 }) // hold on the title

    .to('.intro-content', { opacity: 0, y: -12, duration: 0.5 }, '+=0')
    .to(skipBtn, { opacity: 0, duration: 0.3 }, '<')
    .to('.intro-photo-wrap', { opacity: 0, duration: 0.6 }, '<')
    .to('.intro-grain', { opacity: 0, duration: 0.4 }, '<')
    .to('.intro-letterbox.top', { y: '-100%', duration: 0.6, ease: 'power3.in' }, '-=0.1')
    .to('.intro-letterbox.bottom', { y: '100%', duration: 0.6, ease: 'power3.in' }, '<')
    .to(overlay, { opacity: 0, duration: 0.4 }, '-=0.2');

  skipBtn.addEventListener('click', () => {
    tl.progress(1);
  });
}