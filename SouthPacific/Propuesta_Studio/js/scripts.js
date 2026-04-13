// NAV scroll
window.addEventListener('scroll', () => {
  document.getElementById('main-nav').classList.toggle('scrolled', window.scrollY > 60);
});

// Reveal on scroll
const obs = new IntersectionObserver(
  es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: .06 }
);
document.querySelectorAll('.rv').forEach(el => obs.observe(el));

// Hamburger menu
const ham = document.getElementById('hamburger');
const mm  = document.getElementById('mobile-menu');
ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  mm.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.ml, .mobile-menu .nav-cta').forEach(a => {
  a.addEventListener('click', () => {
    ham.classList.remove('open');
    mm.classList.remove('open');
  });
});
