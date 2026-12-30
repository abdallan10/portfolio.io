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

  const cibles = document.querySelectorAll('.sec-head, .exp-card, .exp-card li, .stage-card, .tl-item, .project-highlight, .stack-pill, .quick-card, .sk, .lv-row, .ct, .ct-hero, .contact-grid > div, .contact-pill, .fm, .cc');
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

// menu mobile
document.addEventListener('DOMContentLoaded', () => {
  const liens = document.querySelector('.nav-links');
  if (!liens) return;
  const bouton = document.createElement('button');
  bouton.type = 'button';
  bouton.className = 'burger';
  bouton.setAttribute('aria-label', 'Menu');
  bouton.setAttribute('aria-expanded', 'false');
  bouton.innerHTML = '<span></span><span></span><span></span>';
  liens.before(bouton);
  const ouvrir = (oui) => {
    liens.classList.toggle('open', oui);
    bouton.setAttribute('aria-expanded', String(oui));
  };
  bouton.addEventListener('click', () => ouvrir(!liens.classList.contains('open')));
  document.addEventListener('click', (e) => { if (!e.target.closest('nav')) ouvrir(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') ouvrir(false); });
});
