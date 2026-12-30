const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
});

// animations : apparition en cascade et barre de progression
document.addEventListener('DOMContentLoaded', () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cibles = document.querySelectorAll('.sec-head, .exp-card, .exp-card li, .stage-card, .tl-item, .project-highlight, .stack-pill, .quick-card, .sk, .lv-row, .ct, .ct-hero, .contact-grid > div, .contact-pill, .fm');
  const vue = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      e.target.style.animationDelay = Math.min(i * 70, 600) + 'ms';
      e.target.classList.add('vu');
      vue.unobserve(e.target);
    });
  }, { threshold: 0.05 });
  cibles.forEach((el) => { el.classList.add('anim'); vue.observe(el); });

  const barre = document.createElement('div');
  barre.className = 'progress';
  document.body.appendChild(barre);
  const avance = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    barre.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
  };
  addEventListener('scroll', avance, { passive: true });
  avance();
});
