// js/timeline.js
// GSAP-driven motion: one orchestrated hero entrance + scroll-triggered
// reveals that respond to actual scroll position.

export function initMotion({ playHeroEntrance = true } = {}) {
  if (typeof gsap === 'undefined') return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    document.documentElement.classList.add('reduced-motion');
    document.querySelectorAll('.skill-fill').forEach((fill) => {
      fill.style.width = fill.dataset.value + '%';
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Hero entrance (single orchestrated sequence) ---------- */
  if (playHeroEntrance) {
  const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTimeline
    .from('.hero-kicker', { opacity: 0, x: -12, duration: 0.6 })
    .from('.hero-name .char', {
      opacity: 0,
      y: 30,
      duration: 0.7,
      stagger: 0.02,
    }, '-=0.3')
    .from('.hero-role', { opacity: 0, y: 12, duration: 0.6 }, '-=0.3')
    .from('.hero-desc', { opacity: 0, y: 12, duration: 0.6 }, '-=0.4')
    .from('.hero-actions', { opacity: 0, y: 12, duration: 0.6 }, '-=0.4')
    .from('.hero-social a', { opacity: 0, y: 8, duration: 0.4, stagger: 0.06 }, '-=0.3')
    .from('.hero-panel', { opacity: 0, x: 24, duration: 0.8 }, '-=0.9')
    .from('.schematic-draw', {
      strokeDashoffset: (i, target) => target.getTotalLength ? target.getTotalLength() : 0,
      duration: 1.2,
    }, '-=0.6');
  }

  /* ---------- Scroll-triggered section reveals ---------- */
  document.querySelectorAll('.reveal-up').forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      }
    );
  });

  /* ---------- Timeline items: draw in from the rail ---------- */
  gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, x: -16 },
      {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 88%',
          once: true,
        },
      }
    );
  });

  /* ---------- Project cards: staggered entrance as deck scrolls into view ---------- */
  gsap.fromTo('.project-card',
    { opacity: 0, y: 24 },
    {
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.deck-scroller',
        start: 'top 80%',
        once: true,
      },
    }
  );

  /* ---------- Skill bars: fill on scroll into view ---------- */
  document.querySelectorAll('.skill-fill').forEach((fill) => {
    gsap.to(fill, {
      width: fill.dataset.value + '%',
      duration: 1.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: fill,
        start: 'top 90%',
        once: true,
      },
    });
  });

  /* ---------- Header border-on-scroll ---------- */
  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
      document.querySelector('.site-header').classList.toggle('is-scrolled', self.scroll() > 80);
    },
  });
}