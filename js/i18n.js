/* ============================================================
   АНГЛИЙСКИЕ ТЕКСТЫ СТРАНИЦЫ.
   Русские тексты берутся прямо из index.html (элементы с data-i18n).
   Поменяли русский текст в index.html — поправьте здесь английский
   с тем же ключом.
   ============================================================ */
const I18N_EN = {
  pageTitle:   'Alesya Batsatsenko — portfolio',
  photoAlt:    'Alesya in a forest clearing at sunset, holding a peony',
  caption:     'that’s me :)',
  name:        '<span class="surname">Batsatsenko</span> Alesya Andreevna',
  tagline:     'About me: I’m 18, a fourth-year college student majoring in Software Development.',
  intro:       'Right now I manage IT projects and build them myself: from a school gradebook on ASP.NET Core and React apps with an AI dispatcher to cloud infrastructure in Yandex Cloud and a VK ORD integration. Before that I led a development team, taught kids to code, doubled a coffee shop’s revenue and ran a kids’ shooting gallery. Each profession is a separate frame on the film strip below — inside are my experience, responsibilities, results and projects with presentations and GitHub links.',
  note:        'scroll and pick a frame — see my experience, responsibilities, projects and results',
  footerTitle: 'Have a project, a team, an idea or a job?',
  footerText:  'Message or call me — I reply fast!',
  theme:       'Switch light',
  contacts:    'Contacts',
  professions: 'Professions',
  details:     'Details'
};

// Короткие подписи, которые собирает сам скрипт
const UI = {
  ru: { edge: 'АЛЕСЯ 400', photoFor: 'Фото для раздела', langBtn: 'EN', langBtnLabel: 'Switch to English' },
  en: { edge: 'ALESYA 400', photoFor: 'Photo for the section', langBtn: 'RU', langBtnLabel: 'Переключить на русский' }
};
