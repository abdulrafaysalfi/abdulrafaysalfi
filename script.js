const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

function closeNavigation() {
  nav?.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
  toggle?.setAttribute('aria-label', 'Open navigation');
}

toggle?.addEventListener('click', () => {
  const open = nav?.classList.toggle('open') ?? false;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});

nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNavigation));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeNavigation();
});
document.addEventListener('click', event => {
  if (nav?.classList.contains('open') && !nav.contains(event.target) && !toggle?.contains(event.target)) {
    closeNavigation();
  }
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Reveal sections as they enter the viewport; respect reduced-motion preferences.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  document.body.classList.add('reveal-ready');
  const revealTargets = document.querySelectorAll(
    '.section-label, .about-grid, .skill-card, .section-heading-row, .project-card, .timeline-item, .certification-band, .contact-inner > *'
  );
  revealTargets.forEach((element, index) => {
    element.classList.add('reveal');
    if (element.classList.contains('skill-card')) element.classList.add(`reveal-delay-${(index % 3) + 1}`);
  });
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(element => observer.observe(element));
}
