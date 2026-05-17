(function () {
  'use strict';

  const burgerBtn = document.getElementById('burger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuOverlay = document.getElementById('menu-overlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const header = document.getElementById('header');
  const contactForm = document.getElementById('contact-form');
  const successModal = document.getElementById('success-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBackdrop = successModal?.querySelector('[data-close-modal]');
  const navLinks = document.querySelectorAll('.nav-link');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ----- Mobile burger menu ----- */
  function openMenu() {
    mobileMenu.classList.add('is-open');
    burgerBtn.classList.add('is-open');
    burgerBtn.setAttribute('aria-expanded', 'true');
    burgerBtn.setAttribute('aria-label', 'Закрыть меню');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
  }

  function closeMenu() {
    mobileMenu.classList.remove('is-open');
    burgerBtn.classList.remove('is-open');
    burgerBtn.setAttribute('aria-expanded', 'false');
    burgerBtn.setAttribute('aria-label', 'Открыть меню');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
  }

  function toggleMenu() {
    if (mobileMenu.classList.contains('is-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  burgerBtn?.addEventListener('click', toggleMenu);
  menuOverlay?.addEventListener('click', closeMenu);

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && mobileMenu.classList.contains('is-open')) {
      closeMenu();
    }
  });

  /* ----- Header scroll effect ----- */
  function onScroll() {
    if (window.scrollY > 40) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
    updateActiveNav();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ----- Active nav link on scroll ----- */
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('nav-link--active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  /* ----- Contact form ----- */
  function openModal() {
    successModal.classList.add('is-visible');
    successModal.setAttribute('aria-hidden', 'false');
    modalCloseBtn?.focus();
    document.body.classList.add('menu-open');
  }

  function closeModal() {
    successModal.classList.remove('is-visible');
    successModal.setAttribute('aria-hidden', 'true');
    if (!mobileMenu.classList.contains('is-open')) {
      document.body.classList.remove('menu-open');
    }
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const inputs = [nameInput, emailInput, messageInput];

    let isValid = true;

    inputs.forEach((input) => input?.classList.remove('form-input--error'));

    if (!nameInput?.value.trim()) {
      nameInput?.classList.add('form-input--error');
      isValid = false;
    }

    if (!emailInput?.value.trim() || !validateEmail(emailInput.value)) {
      emailInput?.classList.add('form-input--error');
      isValid = false;
    }

    if (!messageInput?.value.trim()) {
      messageInput?.classList.add('form-input--error');
      isValid = false;
    }

    if (!isValid) return;

    contactForm.reset();
    openModal();
  });

  modalCloseBtn?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', closeModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (successModal?.classList.contains('is-visible')) {
        closeModal();
      }
      if (mobileMenu?.classList.contains('is-open')) {
        closeMenu();
      }
    }
  });
})();
