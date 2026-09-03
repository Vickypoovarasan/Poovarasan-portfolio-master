// js/typewriter.js
// Terminal-style role readout. Types and deletes a list of role strings
// inside a target element, e.g. <span id="role-text"></span>

export function initTypewriter(targetId, words, { typeSpeed = 70, deleteSpeed = 40, holdTime = 1800, pauseTime = 400 } = {}) {
  const el = document.getElementById(targetId);
  if (!el) return;

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const word = words[wordIndex];

    if (deleting) {
      charIndex--;
      el.textContent = word.substring(0, charIndex);
    } else {
      charIndex++;
      el.textContent = word.substring(0, charIndex);
    }

    let speed = deleting ? deleteSpeed : typeSpeed;

    if (!deleting && charIndex === word.length) {
      deleting = true;
      speed = holdTime;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = pauseTime;
    }

    setTimeout(tick, speed);
  }

  tick();
}