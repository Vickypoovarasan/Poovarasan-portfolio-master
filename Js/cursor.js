// js/cursor.js
// Minimal custom cursor: a small amber dot that expands into a ring
// over interactive elements. Skipped entirely on touch/coarse pointers.

export function initCursor() {
  if (window.matchMedia('(hover: none)').matches) return;

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  document.body.appendChild(dot);

  let x = 0, y = 0, visible = false;

  window.addEventListener('mousemove', (e) => {
    x = e.clientX;
    y = e.clientY;
    if (!visible) {
      dot.classList.add('is-visible');
      visible = true;
    }
    dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  });

  window.addEventListener('mouseleave', () => {
    dot.classList.remove('is-visible');
    visible = false;
  });

  const hoverTargets = document.querySelectorAll('a, button, .project-card, input, textarea');
  hoverTargets.forEach((el) => {
    el.addEventListener('mouseenter', () => dot.classList.add('is-hover'));
    el.addEventListener('mouseleave', () => dot.classList.remove('is-hover'));
  });
}