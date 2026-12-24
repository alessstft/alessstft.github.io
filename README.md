# Портфолио — Бацаценко Алеся Андреевна

Сайт-портфолио: **https://alessstft.github.io/**

## Что внутри

- `index.html` — страница-плёнка с кадрами-профессиями: «Программист», «Заместитель руководителя», «Преподаватель», «Маркетинг и аналитика», «Администратор». Проекты показываются внутри кадров: у «Программиста» вкладка «Проекты» (7 работ), у «Маркетинга и аналитики» вкладка «Проекты» (зимняя практика и VK ORD).
- `js/config.js` — контакты, стек и список проектов (описания, результаты, ссылки на презентации, GitHub и демо).
- `js/roles.js`, `js/roles.en.js` — тексты кадров на русском и английском.
- `js/main.js`, `js/i18n.js`, `js/analytics.js` — логика страницы, перевод и статистика посещений.
- `presentations/` — презентации пяти проектов 2026 года: PDF (открывается в браузере), PPTX (редактируемый файл) и текст выступления по слайдам (`*-story.md`). Заметки докладчика также встроены в PPTX.
- `img/` — фото и обложка проектов.

## Проекты 2026 года

| Проект | GitHub | Презентация |
| --- | --- | --- |
| ШколаОнлайн — электронный журнал и дневник | [Diary_shool](https://github.com/alessstft/Diary_shool) | [PDF](presentations/shkola-online.pdf) · [PPTX](presentations/shkola-online.pptx) · [текст](presentations/shkola-online-story.md) |
| React и Angular: от доски заявок до ИИ-диспетчера | [React](https://github.com/alessstft/React) | [PDF](presentations/react-course.pdf) · [PPTX](presentations/react-course.pptx) · [текст](presentations/react-course-story.md) |
| Yandex Cloud: инфраструктура и сайт «Горизонт» | [yandex_cloud](https://github.com/alessstft/yandex_cloud) | [PDF](presentations/yandex-cloud.pdf) · [PPTX](presentations/yandex-cloud.pptx) · [текст](presentations/yandex-cloud-story.md) |
| Зимняя практика РПО · 2026: веб-аналитика и SEO | [winter-practice-2026-template-main](https://github.com/alessstft/winter-practice-2026-template-main) | [PDF](presentations/winter-practice.pdf) · [PPTX](presentations/winter-practice.pptx) · [текст](presentations/winter-practice-story.md) |
| Рейтинг VPS/VDS + VK ORD | [VK_ORD_API](https://github.com/alessstft/VK_ORD_API) | [PDF](presentations/vk-ord.pdf) · [PPTX](presentations/vk-ord.pptx) · [текст](presentations/vk-ord-story.md) |

## Как добавить новый проект

1. Положите PDF и PPTX презентации в `presentations/`.
2. Добавьте объект в массив `projects` в `js/config.js` (поля `title`, `role`, `year`, `spec`, `stack`, `desc`, `highlights`, `url`, `repo`, `demo`, `en`).
3. Поле `spec` раскладывает проект по кадрам-профессиям: `['dev']` — «Программист», `['marketing']` — «Маркетинг и аналитика», можно указать обе специальности `['dev', 'marketing']`. Отдельного кадра «Мои проекты» нет — проекты живут внутри вкладки «Проекты» у каждой профессии.
4. Закоммитьте и запушьте в `main` — GitHub Pages обновится автоматически.
