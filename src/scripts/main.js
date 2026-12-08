'use strict';

const subscribeForm = document.querySelector('.subscribe__form');

subscribeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  subscribeForm.reset();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
