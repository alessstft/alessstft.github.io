/* ============================================================
   НАСТРОЙКИ — здесь Алеся меняет контакты и ссылки на проекты.
   Пустая строка '' — ссылка просто не покажется на сайте.
   У каждого проекта есть блок en: { ... } — это английская версия.
   Поля проекта:
     title, role, desc — обязательные
     year   — бейдж года (необязательно)
     spec   — специальности, где показывать проект: 'dev' (программист), 'marketing' (маркетинг и аналитика)
     stack  — список технологий (необязательно)
     highlights — 2–3 главных результата (необязательно)
     url    — презентация (PDF/PPTX в папке presentations/)
     repo   — ссылка на GitHub
     demo   — живое демо (необязательно)
   ============================================================ */
const CONFIG = {
  github:   'https://github.com/alessstft',
  telegram: 'alessstis',  // ник в Telegram без @
  phone:    '+79995288988',
  email:    '',          // например 'alesya@mail.ru'

  // Технологии — впишите свой стек (одинаковый для обоих языков)
  stack: [
    'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Angular',
    'Python', 'C# / ASP.NET Core', 'Node.js', 'Flask', 'SQLite', 'PostgreSQL',
    'Docker', 'Git', 'Linux / Nginx', 'n8n / Ollama'
  ],

  projects: [
    {
      title: 'ШколаОнлайн — электронный журнал и дневник',
      role:  'Full-stack · ASP.NET Core',
      year:  '2026',
      spec:  ['dev'],
      stack: ['C#', 'ASP.NET Core 8', 'Razor Pages', 'EF Core', 'SQLite', 'SignalR', 'Telegram Bot'],
      desc:  'Школьный журнал и дневник в одном сервисе: оценки, посещаемость, уроки и домашние задания, чат сотрудников и Telegram-бот, который сам присылает оценки, ДЗ и напоминания об экзаменах. Два интерфейса — тетрадь для ученика и бумажный журнал для учителя.',
      highlights: [
        '6 ролей и 13 таблиц EF Core: журнал, дневник, уроки, чат и уведомления',
        'Telegram-бот: привязка по одноразовому коду, 5 типов уведомлений, команды /today, /grades, /exams',
        'REST API v1/v2 с JWT и Swagger, SignalR без F5, CSRF/CSP и блокировка после 5 попыток входа'
      ],
      url:   'presentations/shkola-online.pdf',
      repo:  'https://github.com/alessstft/Diary_shool',
      en: {
        title: 'SchoolOnline — electronic gradebook & diary',
        role:  'Full-stack · ASP.NET Core',
        desc:  'A school gradebook and diary in one service: grades, attendance, lessons and homework, staff chat and a Telegram bot that sends grades, homework and exam reminders. Two interfaces — a notebook for students and a paper-style journal for teachers.',
        highlights: [
          '6 roles and 13 EF Core tables: journal, diary, lessons, chat and notifications',
          'Telegram bot: one-time link code, 5 notification types, /today, /grades and /exams commands',
          'REST API v1/v2 with JWT and Swagger, live SignalR updates, CSRF/CSP and lockout after 5 failed logins'
        ]
      }
    },
    {
      title: 'React и Angular: от доски заявок до ИИ-диспетчера',
      role:  'Frontend · React / Angular',
      year:  '2026',
      spec:  ['dev'],
      stack: ['React 19', 'TypeScript', 'Vite', 'Angular 22', 'PocketBase', 'Docker', 'n8n', 'Ollama', 'Vitest'],
      desc:  'Четыре модуля по дисциплине «Фронтенд в эпоху ИИ». Доска заявок ИТ-отдела колледжа выросла от localStorage до PocketBase, ИИ-диспетчера на Ollama и Telegram-бота; рядом — монитор сайтов с ночной проверкой и уведомлениями, его Angular-версия и новостной дайджест.',
      highlights: [
        '4 приложения: доска заявок, монитор сайтов, Angular-версия и дайджест новостей',
        '32 автотеста (Vitest + Testing Library), Lighthouse 100 по доступности, CI с линтером и тестами',
        'Docker Compose: PocketBase + n8n + Ollama; ночная проверка 7 сайтов через GitHub Actions'
      ],
      url:   'presentations/react-course.pdf',
      repo:  'https://github.com/alessstft/React',
      demo:  'https://alessstft.github.io/monitoring/',
      en: {
        title: 'React & Angular: from a request board to an AI dispatcher',
        role:  'Frontend · React / Angular',
        desc:  'Four modules of the “Frontend in the AI Era” course. A college IT request board grew from localStorage to PocketBase, an Ollama-powered AI dispatcher and a Telegram bot; alongside it — a website monitor with nightly checks and alerts, its Angular version and a news digest.',
        highlights: [
          '4 apps: request board, website monitor, Angular version and news digest',
          '32 automated tests (Vitest + Testing Library), Lighthouse 100 accessibility, CI with lint and tests',
          'Docker Compose: PocketBase + n8n + Ollama; nightly checks of 7 sites via GitHub Actions'
        ]
      }
    },
    {
      title: 'Yandex Cloud: инфраструктура и сайт «Горизонт»',
      role:  'DevOps · Linux',
      year:  '2026',
      spec:  ['dev'],
      stack: ['Yandex Cloud', 'VPC', 'Compute Cloud', 'Ubuntu 24.04', 'Nginx', 'Gunicorn', 'Flask', 'systemd'],
      desc:  'Облачная инфраструктура учебного центра с нуля: сеть из пяти подсетей, группы безопасности по принципу минимальных привилегий, статический IP с DDoS-защитой и виртуальная машина с Flask-сайтом «Горизонт» и портфолио загрузки файлов.',
      highlights: [
        'VPC 10.10.0.0/16, 5 подсетей, 2 группы безопасности, SSH только с доверенного адреса',
        'Nginx → Gunicorn (3 воркера) → Flask; автозапуск через systemd проверен перезагрузкой',
        'Загрузка работ до 16 МиБ без БД; конфигурация 978,13 ₽/мес — в бюджете 1000 ₽'
      ],
      url:   'presentations/yandex-cloud.pdf',
      repo:  'https://github.com/alessstft/yandex_cloud',
      en: {
        title: 'Yandex Cloud: infrastructure and the “Gorizont” website',
        role:  'DevOps · Linux',
        desc:  'Cloud infrastructure for an education centre built from scratch: a five-subnet VPC, least-privilege security groups, a static IP with DDoS protection and a VM running the Flask website “Gorizont” with a file-upload portfolio.',
        highlights: [
          'VPC 10.10.0.0/16, 5 subnets, 2 security groups, SSH from a trusted address only',
          'Nginx → Gunicorn (3 workers) → Flask; systemd autostart verified by a real reboot',
          'File uploads up to 16 MiB with no database; 978.13 ₽/month — within the 1000 ₽ budget'
        ]
      }
    },
    {
      title: 'Зимняя практика РПО · 2026: веб-аналитика и SEO',
      role:  'Веб-аналитик · SEO · маркетолог',
      year:  '2026',
      spec:  ['marketing'],
      stack: ['GA4', 'UTM', 'SEO', 'Google Таблицы', 'Apps Script', 'n8n', 'HTML/CSS/JS', 'QA'],
      desc:  'Пять дней зимней академии: веб-аналитика и SEO-база сайта, разбор воронки и качества данных, UTM-метки и GA4, приём заявок в Google Таблицу, сайт барбершопа «Фейд Клаб» с 20 событиями аналитики, календарём записи и формой, а также QA-сверка и приёмка проекта.',
      highlights: [
        '20 отчётов за 5 дней: воронка 40% против 30%, чистка реестра заявок, сверка 254 / 22 / 19 / 13',
        'Сайт «Фейд Клаб»: 8 страниц + 404, 20 событий GA4, 12 UTM-меток, календарь на 14 дней и .ics',
        'SEO-база: уникальные title и description, Open Graph, OG-картинки, один h1 и семантические h2',
        'Приёмник Apps Script: 13 столбцов, защита от дублей, 14 проверок из 14 на Node-моке'
      ],
      url:   'presentations/winter-practice.pdf',
      repo:  'https://github.com/alessstft/winter-practice-2026-template-main',
      demo:  'https://ga4-analytics-lab-woad.vercel.app',
      en: {
        title: 'Winter Practice 2026: web analytics & SEO',
        role:  'Web analyst · SEO · marketer',
        desc:  'Five days of the winter academy: web analytics and an SEO foundation for the website, funnel and data-quality analysis, UTM tags and GA4, collecting leads in Google Sheets, a barbershop “Fade Club” website with 20 analytics events, a booking calendar and a form, plus QA reconciliation and project acceptance.',
        highlights: [
          '20 reports in 5 days: 40% vs 30% conversion, lead registry cleanup, reconciliation 254 / 22 / 19 / 13',
          '“Fade Club” website: 8 pages + 404, 20 GA4 events, 12 UTM tags, a 14-day booking calendar and .ics',
          'SEO foundation: unique title and description, Open Graph, OG images, a single h1 and semantic h2',
          'Apps Script lead receiver: 13 columns, duplicate protection, 14/14 checks on a Node mock'
        ]
      }
    },
    {
      title: 'Рейтинг VPS/VDS + VK ORD',
      role:  'Full-stack · Node.js',
      year:  '2026',
      spec:  ['dev', 'marketing'],
      stack: ['Node.js 22', 'Express 5', 'SQLite', 'Vanilla JS', 'VK ORD API', 'GitHub Actions'],
      desc:  'Доработала таблицу рейтинга VPS/VDS и добавила учёт реальных показов с защитой от ботов и дублей, интеграцию с REST API VK ORD, ежемесячный планировщик выгрузки и админ-панель. Безопасное демо опубликовано на GitHub Pages.',
      highlights: [
        'Показ засчитывается только за видимую ≥ 1 с строку; боты, дубли и лимиты отсекаются на сервере',
        'VK ORD: dry-run, песочница, 3 уровня защиты от дублей, retry 429/5xx, планировщик по Москве',
        '18 автотестов; выгрузка 16 erid / 968 показов; повторный запуск — 0 отправок, 16 пропусков'
      ],
      url:   'presentations/vk-ord.pdf',
      repo:  'https://github.com/alessstft/VK_ORD_API',
      demo:  'https://alessstft.github.io/VK_ORD_API/',
      en: {
        title: 'VPS/VDS rating + VK ORD',
        role:  'Full-stack · Node.js',
        desc:  'Improved the VPS/VDS rating table and added real impression tracking with bot and duplicate protection, VK ORD REST API integration, a monthly upload scheduler and an admin panel. A safe demo is published on GitHub Pages.',
        highlights: [
          'An impression counts only for a row visible ≥ 1 s; bots, duplicates and rate limits are filtered server-side',
          'VK ORD: dry-run, sandbox, 3 layers of duplicate protection, retry on 429/5xx, Moscow-time scheduler',
          '18 automated tests; upload of 16 erids / 968 impressions; a repeat run sent 0 and skipped 16'
        ]
      }
    },
    {
      title: 'CRM для агрегатора заявок',
      role:  'Менеджер проекта',
      spec:  ['dev'],
      desc:  'Единая база для управления заявками, рекламой и бухгалтерией небольшой службы бытового ремонта.',
      url:   'https://docs.google.com/presentation/d/16yZVwII9pjvKSot1GM-i-0wvH7UrpT1DziM3VpMRDdU/edit?usp=sharing',
      en: {
        title: 'CRM for a service request aggregator',
        role:  'Project manager',
        desc:  'A single system for managing requests, advertising and accounting for a small home repair service.'
      }
    },
    {
      title: 'Видеоконференции во внутренней сети',
      role:  'Тимлид',
      spec:  ['dev'],
      desc:  'Разработка высокопроизводительного и удобного сервиса для видеоконференций, сочетающего богатый функционал популярных аналогов с современной технической реализацией.',
      url:   'https://docs.google.com/presentation/d/18D_ciZPjcyScoSYJiglOrLQ3TXoHy8blSz_BJmtouOo/edit?usp=sharing',
      en: {
        title: 'Video conferencing on an internal network',
        role:  'Team lead',
        desc:  'A fast, easy-to-use video conferencing service that combines the rich features of popular alternatives with a modern technical implementation.'
      }
    },
    {
      title: 'ТГ-бот для путешественников',
      role:  'Фуллстек',
      spec:  ['dev'],
      desc:  'Поступила задача: «Хочу себе в компанию бота, с которым буду отправлять своих клиентов по разным городам России». Остальное — наша задача: от идеи до реализации.',
      url:   'https://docs.google.com/presentation/d/1aFZ9oMPxnuX5VPzGbtBziPQZmrQBNlvrpITH5WyXnWc/edit?usp=sharing',
      en: {
        title: 'Telegram bot for travelers',
        role:  'Full-stack',
        desc:  'The brief: “I want a bot for my company to send my clients on trips to different cities across Russia.” Everything else was on us — from idea to launch.'
      }
    }
  ],

  // Сертификаты — показываются во вкладке «Сертификаты» у маркетолога.
  // Чтобы добавить новый: положите картинку в img/certificates/ и скопируйте блок { ... }.
  certificates: [
    {
      img:   'img/certificates/netology-product-marketing.jpg',
      title: '«Продуктовый маркетинг: как создать продукт, который хотят купить»',
      org:   'Нетология',
      year:  '2026',
      en: {
        title: 'Product Marketing: How to Build a Product People Want to Buy',
        org: 'Netology'
      }
    },
    {
      img:   'img/certificates/hp-life-selling-online.jpg',
      title: 'Selling Online — продажи в интернете: стратегии онлайн-продаж и маркетинга, карточки товаров, клиентский сервис',
      org:   'HP LIFE, HP Foundation',
      year:  '2026',
      en: {
        title: 'Selling Online: online sales and marketing strategies, product listings, customer service',
        org: 'HP LIFE, HP Foundation'
      }
    }
  ]
};
