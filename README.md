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
app/                     страница, layout, providers.tsx, API-роуты (app/api/*: мок)
components/
  sections/              секции страницы; в каждой папке всё для этой секции
    Goals/                 Goals.tsx, Goals.module.css, Goals.test.tsx,
                           useGoals.ts, goalsFilter.ts (Zustand), goalsSelectors.ts, goalsQuery.ts
    Steps/                 Steps.tsx, Steps.module.css, Steps.test.tsx, useSteps.ts
    Header/ Hero/ Solution/ Reviews/ Faq/ Cta/ Footer/
  ui/                    переиспользуемые части: Button, Logo, Phone (+PhoneImage), ScrollReveal
hooks/                   общие хуки (useInView)
lib/                     api (fetchJson), data (серверные загрузчики), reveal, mock-server
content/                 данные: landing.ts (тексты, ссылки), mock.ts (цели, отзывы, FAQ)
e2e/                     сценарии Playwright
public/assets/           логотип и скриншоты
```

Правило: в папке компонента лежит всё, что нужно только ему (стили, тесты, его хуки и селекторы).
Снаружи компонент импортируется по папке: `import { Hero } from "@/components/sections/Hero"`.
Если что-то начинает использоваться в двух местах, оно переезжает в `ui/`, `hooks/` или `lib/`.

## Стили

CSS Modules: стили компонента лежат в `Компонент.module.css`. В `app/globals.css` только сброс, базовая типографика и утилиты (`.container`, `.sr`, `.eyebrow`, `[data-reveal]`).

## Данные и мок-API

- `content/landing.ts`: тексты шагов и карточек, контакты, ссылки на APK
- `content/mock.ts`: цели, отзывы, FAQ (отзывы тестовые, замените перед публикацией)
- `app/api/{goals,reviews,faq,steps}`: мок-эндпоинты; `?delay=мс` и `?fail=1` имитируют задержку и ошибку
- `lib/api.ts`, `lib/data.ts`: слой данных. Если задать `NEXT_PUBLIC_API_URL`, страница пойдёт на настоящий бэкенд
- `components/sections/Goals/useGoals.ts`: TanStack Query + Zustand + селекторы для секции целей

Посмотреть состояние ошибки: временно поменяйте путь в `components/sections/Goals/goalsQuery.ts` на `"/goals?fail=1"`.

## Тесты

- Unit и компоненты: Vitest + Testing Library, файлы `*.test.ts(x)` рядом с кодом.
- Async Server Components (`app/page.tsx`) в jsdom не рендерятся, поэтому страница целиком проверяется e2e (`e2e/`).

## TODO

- [ ] Ссылки на APK (Яндекс Диск, GitHub) в `content/landing.ts`
- [ ] Скриншоты шагов и hero, SVG-иконки в карточках
- [ ] Заменить тестовые отзывы
- [ ] CI (GitHub Actions) и деплой
