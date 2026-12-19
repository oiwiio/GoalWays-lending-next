# Goal Ways — лендинг (Next.js + FSD)

Лендинг мобильного приложения Goal Ways. Next.js (App Router) + TypeScript, SSR, архитектура Feature-Sliced Design, мок-данные.

## Быстрый старт

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production-сборка
npm start        # запуск собранной версии
```

Нужен Node.js 20.9+.

## Скрипты

| Команда             | Что делает                                                        |
| ------------------- | ----------------------------------------------------------------- |
| `npm run lint`      | ESLint (правила Next.js + TypeScript)                             |
| `npm run fsd`       | Steiger: проверка архитектуры FSD (слои, публичные API, сегменты) |
| `npm run typecheck` | Проверка типов (`tsc --noEmit`)                                   |
| `npm run format`    | Prettier: отформатировать (`format:check`: только проверить)      |
| `npm test`          | Unit-тесты (Vitest + Testing Library)                             |
| `npm run test:e2e`  | E2E (Playwright), перед первым запуском: `npx playwright install` |

## Архитектура (Feature-Sliced Design)

Код лежит в `src/` по слоям. Слой может импортировать только из слоёв **ниже** себя, а слайсы одного слоя друг о друге не знают:

```
app → pages → widgets → features → entities → shared
```

| Слой       | Что здесь                                                                                 |
| ---------- | ----------------------------------------------------------------------------------------- |
| `app`      | Точка входа: корневой layout, шрифт, метаданные, провайдеры, глобальные стили, мок-API    |
| `pages`    | Страницы: загружают данные и собирают виджеты (`landing`)                                 |
| `widgets`  | Крупные блоки страницы: header, hero, solution, goals, steps, reviews, faq, cta, footer   |
| `features` | Действия пользователя: `filter-goals` (фильтр целей по категориям)                        |
| `entities` | Бизнес-сущности: `goal`, `review`, `faq`, `step` (типы, мок-данные, загрузчики, карточки) |
| `shared`   | Всё общее: `ui` (Button, Logo, Phone, ScrollReveal), `api`, `lib`, `config`               |

Внутри слайса код делится на сегменты по назначению: `ui`, `model` (состояние, хуки, селекторы), `api`, `config`. Снаружи слайс импортируется только через его `index.ts`:

```ts
import { Hero } from "@/widgets/hero"; // можно
import { Hero } from "@/widgets/hero/ui/Hero"; // нельзя
```

Алиас `@/` указывает на `src/`. Стили компонентов лежат рядом (`*.module.css`), в `src/app/styles/globals.css` только сброс и утилиты.

### Точка входа

Next.js требует папку `app/` в корне проекта для маршрутов, а в FSD слой `app` лежит в `src/app`. Поэтому:

- `app/layout.tsx` и `app/page.tsx` в корне: тонкие файлы-переадресации (`export { ... } from "@/app/layout"` и `"@/pages/landing"`);
- `app/api/*/route.ts`: переадресация на `src/app/api-routes`;
- `pages/` в корне: пустая папка-заглушка, чтобы Next не принял `src/pages` за Pages Router;
- настоящая точка входа: `src/app` (RootLayout, QueryProvider, стили), страница собирается в `src/pages/landing`.

Новая секция: создайте виджет в `src/widgets/<имя>/` и добавьте его в `src/pages/landing/ui/LandingPage.tsx`.

## Нейминг

- Компоненты: `PascalCase`, стили рядом с тем же именем (`GoalCard.tsx` + `GoalCard.module.css`). Остальные файлы: `camelCase` (`fetchJson.ts`, `useSteps.ts`). Папки слайсов: `kebab-case` (`filter-goals`).
- Функции называются глаголом: что делает и над чем (`getGoals`, `selectProgressPercent`, `respondWithMock`, `fetchOrMock`). Обработчики: `handleXxx`, булевы значения: `isXxx`, хуки: `useXxx`.
- Никаких односимвольных имён. В колбэках имя совпадает с сущностью: `goals.map((goal) => ...)`, а не `(g) => ...`. Исключение: `_` для неиспользуемого параметра.
- Стили импортируются как `styles`, не как `s`.
- Поля данных пишутся словами: `question`, `answer`, `completedTasks`, а не `q`, `a`, `done`.
- Название файла совпадает с тем, что он экспортирует: `GoalCard.tsx` экспортирует `GoalCard`.

## Данные и мок-API

- Каждая сущность хранит свои мок-данные в `src/entities/<имя>/api/mock.ts`, а серверный загрузчик `getX` отдаёт их странице.
- `src/app/api-routes`: мок-эндпоинты `/api/{goals,reviews,faq,steps}`; параметры `?delay=мс` и `?fail=1` имитируют задержку и ошибку.
- Если задать `NEXT_PUBLIC_API_URL`, загрузчики пойдут на настоящий бэкенд, остальной код менять не нужно.
- Тексты, ссылки на APK и контакты: `src/shared/config/siteInfo.ts`; карточки блока «Решение»: `src/widgets/solution/config/cards.ts`.
- Отзывы в моках тестовые, замените перед публикацией.

Посмотреть состояние ошибки: временно поменяйте путь в `src/entities/goal/api/goalsQuery.ts` на `"/goals?fail=1"`.

## Тесты

- Unit и компоненты: Vitest + Testing Library, файлы `*.test.ts(x)` лежат рядом с кодом.
- Async Server Components (`LandingPage`) в jsdom не рендерятся, поэтому страница целиком проверяется e2e (`e2e/`).

## TODO

- [ ] Ссылки на APK (`src/shared/config/siteInfo.ts`)
- [ ] Скриншоты шагов (`public/assets`, названия в `src/entities/step/api/mock.ts`)
- [ ] Заменить тестовые отзывы
- [ ] CI (GitHub Actions) и деплой
