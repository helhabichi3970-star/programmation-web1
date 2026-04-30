/* ===================================================
   FOOD MOOD – JavaScript Principal
   Fonctionnalités :
   1. Navbar dynamique (scroll + burger menu)
   2. Slider d'images (hero)
   3. Filtres du menu
   4. Validation du formulaire de contact
   =================================================== */

/* ===================================================
   1. NAVBAR – SCROLL & BURGER MENU
   =================================================== */

const navbar   = document.getElementById('navbar');
const burger   = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

// --- Navbar change d'apparence au scroll ---
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// --- Burger menu : ouvrir / fermer ---
if (burger && navLinks) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    navLinks.classList.toggle('open');
    // Empêche le scroll de la page quand le menu est ouvert
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Fermer le menu en cliquant sur un lien
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Fermer le menu en cliquant en dehors
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
      burger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ===================================================
   2. SLIDER D'IMAGES (Hero – index.html)
   =================================================== */

const slides     = document.querySelectorAll('.slide');
const dotsWrap   = document.getElementById('sliderDots');
const prevBtn    = document.getElementById('prevBtn');
const nextBtn    = document.getElementById('nextBtn');

if (slides.length > 0 && dotsWrap) {
  let currentSlide = 0;
  let autoPlayTimer;

  // Créer les points de navigation
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('dot');
    dot.setAttribute('aria-label', `Aller à la diapositive ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });

  const dots = dotsWrap.querySelectorAll('.dot');

  // Aller à une diapositive
  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  // Slide suivante / précédente
  function nextSlide() { goToSlide(currentSlide + 1); }
  function prevSlide() { goToSlide(currentSlide - 1); }

  // Autoplay toutes les 5 secondes
  function startAutoPlay() {
    autoPlayTimer = setInterval(nextSlide, 5000);
  }
  function stopAutoPlay() {
    clearInterval(autoPlayTimer);
  }

  // Boutons de contrôle
  if (nextBtn) nextBtn.addEventListener('click', () => { stopAutoPlay(); nextSlide(); startAutoPlay(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { stopAutoPlay(); prevSlide(); startAutoPlay(); });

  // Swipe tactile (mobile)
  let touchStartX = 0;
  const heroEl = document.getElementById('hero');
  if (heroEl) {
    heroEl.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    heroEl.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        stopAutoPlay();
        diff > 0 ? nextSlide() : prevSlide();
        startAutoPlay();
      }
    });
  }

  // Démarrer l'autoplay
  startAutoPlay();
}

/* ===================================================
   3. FILTRES DU MENU (menu.html)
   =================================================== */

const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards  = document.querySelectorAll('.menu-card');

if (filterBtns.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Mettre à jour le bouton actif
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      // Afficher / cacher les cartes avec une animation
      menuCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          // Légère animation d'apparition
          card.style.animation = 'none';
          card.offsetHeight; // forcer le reflow
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ===================================================
   4. VALIDATION DU FORMULAIRE DE CONTACT (contact.html)
   =================================================== */

const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Empêcher l'envoi réel (pas de backend)

    let isValid = true;

    // --- Fonctions utilitaires ---

    // Afficher une erreur sur un champ
    function showError(fieldId, errorId, message) {
      const field = document.getElementById(fieldId);
      const error = document.getElementById(errorId);
      field.classList.add('error');
      error.textContent = message;
      isValid = false;
    }

    // Supprimer l'erreur d'un champ
    function clearError(fieldId, errorId) {
      const field = document.getElementById(fieldId);
      const error = document.getElementById(errorId);
      field.classList.remove('error');
      error.textContent = '';
    }

    // Valider une adresse email
    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // --- Réinitialiser les erreurs ---
    clearError('nom',     'nomError');
    clearError('email',   'emailError');
    clearError('sujet',   'sujetError');
    clearError('message', 'messageError');

    // --- Récupérer les valeurs ---
    const nom     = document.getElementById('nom').value.trim();
    const email   = document.getElementById('email').value.trim();
    const sujet   = document.getElementById('sujet').value;
    const message = document.getElementById('message').value.trim();

    // --- Règles de validation ---

    if (nom.length < 2) {
      showError('nom', 'nomError', 'Veuillez entrer votre nom complet (minimum 2 caractères).');
    }

    if (!email) {
      showError('email', 'emailError', 'L\'adresse email est obligatoire.');
    } else if (!isValidEmail(email)) {
      showError('email', 'emailError', 'Veuillez entrer une adresse email valide.');
    }

    if (!sujet) {
      showError('sujet', 'sujetError', 'Veuillez sélectionner un sujet.');
    }

    if (message.length < 10) {
      showError('message', 'messageError', 'Le message doit contenir au moins 10 caractères.');
    }

    // --- Si tout est valide : simuler l'envoi ---
    if (isValid) {
      const submitBtn = document.getElementById('submitBtn');

      // Désactiver le bouton pendant "l'envoi"
      submitBtn.disabled = true;
      submitBtn.textContent = 'Envoi en cours…';

      // Simuler un délai réseau (1.5 secondes)
      setTimeout(() => {
        contactForm.reset();
        contactForm.style.display = 'none';
        formSuccess.classList.add('visible');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Envoyer le message';
      }, 1500);
    }
  });

  // Supprimer les erreurs en temps réel quand l'utilisateur tape
  ['nom', 'email', 'sujet', 'message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        el.classList.remove('error');
        const errorEl = document.getElementById(id + 'Error');
        if (errorEl) errorEl.textContent = '';
      });
    }
  });
}

/* ===================================================
   5. ANIMATION KEYFRAME (injectée via JS pour le filtre menu)
   =================================================== */
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(styleSheet);