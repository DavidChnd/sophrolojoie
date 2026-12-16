// Formulaire de contact : envoi classique via FormSubmit (https://formsubmit.co).
// L'adresse de réception est dans l'attribut action des formulaires (index.html et contact.html).
// Au tout premier envoi, FormSubmit envoie un e-mail d'activation à cette adresse :
// il faut cliquer une seule fois sur le lien pour activer le formulaire.

// Bandeau du haut : ombre au défilement
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// Menu mobile
const toggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (toggle) {
  toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  document.addEventListener('click', e => {
    if (!header.contains(e.target)) navLinks.classList.remove('open');
  });
}

// Lien actif dans le menu
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  a.classList.toggle('active', a.getAttribute('href') === currentPage);
});

// Apparition au défilement
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => obs.observe(el));
} else {
  reveals.forEach(el => el.classList.add('visible'));
}

// Essai temporaire : comparer mandalas et petits lotus devant les besoins (accueil)
// Lien direct possible : ?style=mandalas ou ?style=lotus
const besoins = document.getElementById('besoins');
const essaiBtns = document.querySelectorAll('.essai-style button');
function choisirStyle(style) {
  if (!besoins) return;
  besoins.classList.remove('style-mandalas', 'style-lotus');
  besoins.classList.add('style-' + style);
  essaiBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.style === style ? 'true' : 'false'));
}
if (besoins) {
  const demande = new URLSearchParams(location.search).get('style');
  if (demande === 'lotus' || demande === 'mandalas') choisirStyle(demande);
  essaiBtns.forEach(b => b.addEventListener('click', () => choisirStyle(b.dataset.style)));
}

// Formulaire de contact : retour sur la même page après l'envoi, avec un message de confirmation
const form = document.getElementById('contactForm');
const status = document.getElementById('formSuccess');
const next = document.getElementById('formNext');
if (form && next) {
  next.value = location.origin + location.pathname + '?message=envoye#contactForm';
}
if (status && new URLSearchParams(location.search).get('message') === 'envoye') {
  status.textContent = 'Merci, votre message a bien été envoyé ! Je vous réponds dans les meilleurs délais.';
  status.style.display = 'block';
}
