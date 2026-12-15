# Сайт Артёма Селифанова

Статический сайт на Nuxt 4 (SSR → SSG) с Tailwind CSS 4: лендинг, блог, база знаний и страницы услуг. Production: https://artemselifanov.ru

Подробные правила сборки, деплоя и структуры проекта — в [AGENTS.md](AGENTS.md).

## Команды

- `npm run dev` — локальный dev-сервер (переменные из `.env`, см. `.env.example`)
- `npm run generate` — production-сборка (мета блога → OG-картинки → `nuxt generate` → постобработка → `sitemap`). Использовать только её, не `nuxt generate` напрямую
- `npm run lint` / `npm run lint:fix` — ESLint
- `npm run cleanup` — поиск неиспользуемых файлов и зависимостей (knip)

Требуется Node 20.

## Деплой

Push в ветку `main` запускает GitHub Actions (`.github/workflows/deploy.yml`): `npm ci` → `npm run generate` → публикация на GitHub Pages. Ручной запуск — через `workflow_dispatch`.
