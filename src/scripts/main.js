'use strict';

const menu = document.querySelector('#menu');
const openMenu = document.querySelector('[aria-controls="menu"]');
const closeMenu = menu.querySelector('.top-bar__toggle');
const languages = document.querySelectorAll('.top-bar__language');
const preview = document.querySelector('.preview');
const form = document.querySelector('.digest__form');
const notice = document.querySelector('.page__notice');

function updateHours() {
  const weekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    timeZone: 'Europe/Kyiv',
  }).format(new Date());
  const index = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(
    weekday,
  );
  const schedule = document.querySelector('.footer__hours').children;

  menu.querySelector('.menu__hours').textContent =
    schedule[index].textContent.split(': ')[1];
}

openMenu.addEventListener('click', () => {
  updateHours();
  menu.showModal();
  openMenu.setAttribute('aria-expanded', 'true');
});

menu.addEventListener('close', () => {
  openMenu.setAttribute('aria-expanded', 'false');
});

closeMenu.addEventListener('click', () => menu.close());

menu.addEventListener('click', (event) => {
  if (event.target.closest('a[href^="#"]')) {
    menu.close();
  }
});

const translations = Array.from(
  document.querySelectorAll('[data-en]'),
  (element) => {
    let property = 'textContent';

    if (element.hasAttribute('aria-label')) {
      property = 'ariaLabel';
    } else if (element.hasAttribute('alt')) {
      property = 'alt';
    }

    return {
      element,
      property,
      uk: element[property],
      en: element.dataset.en,
    };
  },
);

function setLanguage(language) {
  document.documentElement.lang = language;

  for (const item of translations) {
    item.element[item.property] = item[language];
  }

  for (const select of languages) {
    select.value = language;
  }

  updateHours();
}

for (const select of languages) {
  select.addEventListener('change', () => setLanguage(select.value));
}

for (const button of document.querySelectorAll('.card__media')) {
  button.addEventListener('click', () => {
    const image = button.querySelector('img').cloneNode();

    image.removeAttribute('class');
    image.loading = 'eager';
    preview.append(image);
    preview.showModal();
  });
}

preview.addEventListener('click', (event) => {
  if (event.target === preview || event.target.closest('.preview__close')) {
    preview.close();
  }
});

preview.addEventListener('close', () => preview.querySelector('img').remove());

let noticeTimer;

form.addEventListener('submit', (event) => {
  event.preventDefault();
  form.reset();
  document.activeElement.blur();
  window.scrollTo({ top: 0 });
  notice.hidden = false;
  window.clearTimeout(noticeTimer);

  noticeTimer = window.setTimeout(() => {
    notice.hidden = true;
  }, 5000);
});
