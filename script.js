
/* МОБИЛЬНОЕ МЕНЮ */

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');

  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute(
    'aria-label',
    isOpen ? 'Закрыть меню' : 'Открыть меню'
  );
});

navigation?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

/* ПОЯВЛЕНИЕ БЛОКОВ ПРИ ПРОКРУТКЕ */

const revealElements = document.querySelectorAll(
  '.section-heading, .benefit-card, .feature-copy, .feature-art, .safety-panel, .newsletter, .footer-main'
);

revealElements.forEach(element => {
  element.classList.add('js-reveal');
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add('is-visible');
  });
}

/* ФОРМА */

const form = document.querySelector('#signup-form');
const message = document.querySelector('#form-message');

form?.addEventListener('submit', event => {
  event.preventDefault();

  const emailInput = form.querySelector('input[type="email"]');

  if (!emailInput.checkValidity()) {
    emailInput.reportValidity();
    return;
  }

  message.textContent =
    'Спасибо! Адрес принят. Мы сообщим о запуске проекта.';

  message.classList.add('success');
  form.reset();
});

/* ЛЁГКИЙ ПАРАЛЛАКС НА ДЕСКТОПЕ */

const visual = document.querySelector('.hero-visual');
const phone = document.querySelector('.phone');

if (
  visual &&
  phone &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches
) {
  visual.addEventListener('mousemove', event => {
    const rect = visual.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    phone.style.transform =
      `rotate(${5 + x * 8}deg) translate(${x * 12}px, ${y * 12}px)`;
  });

  visual.addEventListener('mouseleave', () => {
    phone.style.transform = 'rotate(5deg)';
  });
}

/* ПЛАВЫЙ ПЕРЕХОД К ЯКОРЯМ */

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const targetId = link.getAttribute('href');

    if (!targetId || targetId === '#') return;

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
