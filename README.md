# Goal Ways — лендинг (Next.js)

Лендинг мобильного приложения Goal Ways. Next.js (App Router) + TypeScript, SSR, мок-данные в `content/`.

## Быстрый старт

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production-сборка
npm start        # запуск собранной версии
```

Нужен Node.js 20.9+.

## Скрипты

| Команда                | Что делает                                                        |
| ---------------------- | ----------------------------------------------------------------- |
| `npm run lint`         | ESLint (правила Next.js + TypeScript)                             |
| `npm run lint:fix`     | ESLint с автоисправлением                                         |
| `npm run typecheck`    | Проверка типов (`tsc --noEmit`)                                   |
| `npm run format`       | Prettier: отформатировать                                         |
| `npm run format:check` | Prettier: только проверить                                        |
| `npm test`             | Unit-тесты (Vitest + Testing Library)                             |
| `npm run test:watch`   | Vitest в режиме наблюдения                                        |
| `npm run test:e2e`     | E2E (Playwright), перед первым запуском: `npx playwright install` |

## Структура

```
app/            страница, layout, providers.tsx, API-роуты (app/api/*: мок)
components/     секции и общие компоненты; у каждого рядом *.module.css
hooks/          useSteps (шаги), useGoals (цели), useInView
store/          Zustand: goalsFilter (выбранная категория), goalsSelectors (чистые селекторы)
lib/            api (fetchJson), data (серверные загрузчики), queries, reveal, mock-server
content/        данные: landing.ts (тексты, ссылки), mock.ts (цели, отзывы, FAQ)
e2e/            сценарии Playwright
public/assets/  логотип и скриншоты
```

Правило: компонент только отображает. Данные берутся из `content/` и `lib/`, логика лежит в `hooks/`, фильтрация и вычисления в `store/goalsSelectors.ts`.

## Стили

CSS Modules: стили компонента лежат в `Компонент.module.css`. В `app/globals.css` только сброс, базовая типографика и утилиты (`.container`, `.sr`, `.eyebrow`, `[data-reveal]`).

## Данные и мок-API

- `content/landing.ts`: тексты шагов и карточек, контакты, ссылки на APK
- `content/mock.ts`: цели, отзывы, FAQ (отзывы тестовые, замените перед публикацией)
- `app/api/{goals,reviews,faq,steps}`: мок-эндпоинты; `?delay=мс` и `?fail=1` имитируют задержку и ошибку
- `lib/api.ts`, `lib/data.ts`: слой данных. Если задать `NEXT_PUBLIC_API_URL`, страница пойдёт на настоящий бэкенд
- `hooks/useGoals.ts`: TanStack Query + Zustand + селекторы для секции целей

Посмотреть состояние ошибки: временно поменяйте путь в `lib/queries.ts` на `"/goals?fail=1"`.

## Тесты

- Unit и компоненты: Vitest + Testing Library, файлы `*.test.ts(x)` рядом с кодом.
- Async Server Components (`app/page.tsx`) в jsdom не рендерятся, поэтому страница целиком проверяется e2e (`e2e/`).

## TODO

- [ ] Ссылки на APK (Яндекс Диск, GitHub) в `content/landing.ts`
- [ ] Скриншоты шагов и hero, SVG-иконки в карточках
- [ ] Заменить тестовые отзывы
- [ ] CI (GitHub Actions) и деплой
