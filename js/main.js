/* ── NAV SCROLL ── */
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('solid', window.scrollY > 50);
});

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ── REVEAL ON SCROLL ── */
const revealEls = document.querySelectorAll('.reveal');
const ro = new IntersectionObserver(entries => {
  entries.forEach((en, i) => {
    if (en.isIntersecting) {
      setTimeout(() => en.target.classList.add('in'), i * 70);
      ro.unobserve(en.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
revealEls.forEach(el => ro.observe(el));

/* ── SKILL BARS ── */
const bars = document.querySelectorAll('.bar-fill');
const bo = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('run'); bo.unobserve(en.target); }
  });
}, { threshold: 0.5 });
bars.forEach(b => bo.observe(b));

/* ── ACTIVE NAV ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--blue-pale)' : '';
  });
});

/* ── CONTACT FORM ── */
const form = document.querySelector('form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.form-btn');
    btn.textContent = 'Pesan Terkirim ✓';
    btn.style.background = 'var(--blue)';
    btn.style.color = '#fff';
    setTimeout(() => {
      btn.textContent = 'Kirim Pesan';
      btn.style.background = '';
      btn.style.color = '';
      form.reset();
    }, 3000);
  });
}

/* ── FOOTER YEAR ── */
const yr = document.querySelector('.foot-year');
if (yr) yr.textContent = new Date().getFullYear();