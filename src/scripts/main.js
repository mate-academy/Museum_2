
'use strict';

const menu = document.querySelector('.burger-menu');
const openButton = document.querySelector('.header__menu');
const closeButton = document.querySelector('.burger-menu__close');
const menuLinks = document.querySelectorAll('.burger-menu__link');

function openMenu() {
  menu.hidden = false;
  document.body.classList.add('menu-is-open');
  openButton.setAttribute('aria-expanded', 'true');
}

function closeMenu() {
  menu.hidden = true;
  document.body.classList.remove('menu-is-open');
  openButton.setAttribute('aria-expanded', 'false');
}

openButton.addEventListener('click', openMenu);

closeButton.addEventListener('click', closeMenu);

menuLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !menu.hidden) {
    closeMenu();
  }
});

const subscribeForm = document.querySelector('.subscribe__form');

if (subscribeForm) {
  subscribeForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!subscribeForm.checkValidity()) {
      subscribeForm.reportValidity();
      return;
    }

    subscribeForm.reset();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });
}
