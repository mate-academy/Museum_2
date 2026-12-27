'use strict';

const burger = document.querySelector('.header__burger');
const menu = document.querySelector('#menu');
const closeButton = document.querySelector('.menu__close');
const menuLinks = document.querySelectorAll('.menu__link, .menu__button');

function openMenu() {
  menu.classList.add('menu--open');
  document.body.classList.add('page--no-scroll');
  burger.setAttribute('aria-expanded', true);
}

function closeMenu() {
  menu.classList.remove('menu--open');
  document.body.classList.remove('page--no-scroll');
  burger.setAttribute('aria-expanded', false);
  burger.focus({ preventScroll: true });
}

burger.addEventListener('click', openMenu);
closeButton.addEventListener('click', closeMenu);

menuLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('menu--open')) {
    closeMenu();
  }
});

const subscribeForm = document.querySelector('.subscribe__form');

subscribeForm.addEventListener('submit', (event) => {
  event.preventDefault();

  subscribeForm.reset();

  window.scroll({ top: 0 });
});
