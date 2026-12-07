// =========================================================
//  CONFIGURATION DU FORMULAIRE DE CONTACT
//  Indiquer ici l'adresse e-mail qui doit recevoir les messages.
//  Au tout premier message envoyé, le service FormSubmit envoie
//  un e-mail de confirmation à cette adresse : il faut cliquer
//  sur le lien une seule fois pour activer le formulaire.
// =========================================================
const CONTACT_EMAIL = 'catherinedealmeida47@gmail.com';
const PHONE_DISPLAY = '06 16 17 28 69';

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

// Formulaire de contact
const form = document.getElementById('contactForm');
const status = document.getElementById('formSuccess');

function showStatus(text, ok) {
  if (!status) return;
  status.textContent = text;
  status.classList.toggle('is-error', !ok);
  status.style.display = 'block';
}

if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const button = form.querySelector('button[type="submit"]');

    if (!CONTACT_EMAIL) {
      showStatus(`Le formulaire sera bientôt actif. En attendant, appelez-moi au ${PHONE_DISPLAY}.`, false);
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    if (data._honey) return; // robot détecté
    delete data._honey;
    data._subject = 'Nouveau message depuis le site Sophrolo\'Joie';
    data._template = 'table';

    const label = button ? button.textContent : '';
    if (button) { button.disabled = true; button.textContent = 'Envoi en cours…'; }

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_EMAIL)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      form.reset();
      showStatus('Merci, votre message a bien été envoyé ! Je vous réponds dans les meilleurs délais.', true);
    } catch (err) {
      showStatus(`Le message n'a pas pu être envoyé. Merci de réessayer ou de m'appeler au ${PHONE_DISPLAY}.`, false);
    } finally {
      if (button) { button.disabled = false; button.textContent = label; }
    }
  });
}
