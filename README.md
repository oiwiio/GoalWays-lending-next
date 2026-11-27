# Goal Ways — лендинг (Next.js)

Лендинг мобильного приложения Goal Ways. Next.js (App Router) + TypeScript, SSR, мок-данные в `content/`.

## Быстрый старт

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production-сборка
npm start        # запуск собранной версии
npm run format   # Prettier
```

Нужен Node.js 20.9+.

## Структура

```
app/           страницы, layout, глобальные стили, API-роуты (app/api/steps — мок)
components/    Sections (Header, Hero, Solution, Cta, Footer), Steps, ScrollReveal
content/       мок-данные лендинга (шаги, карточки, контакты)
public/assets/ логотип и скриншоты приложения
```

## Скриншоты шагов

Положите файлы в `public/assets/` под именами из `content/landing.ts` (поле `image`). Если файла нет, показывается заглушка.

## Данные и мок-API

Страница собирается из данных, а не из зашитых текстов:

- `content/landing.ts`: тексты шагов и карточек, контакты, ссылки на APK
- `content/mock.ts`: цели, отзывы, FAQ (отзывы там тестовые, замените перед публикацией)
- `app/api/{goals,reviews,faq}`: мок-эндпоинты; параметры `?delay=мс` и `?fail=1` имитируют задержку и ошибку
- `lib/api.ts`, `lib/data.ts`: слой данных. Если задать `NEXT_PUBLIC_API_URL`, страница пойдёт на настоящий бэкенд, код менять не нужно
- `store/goalsFilter.ts`: Zustand (выбранная категория), `components/Goals.tsx`: TanStack Query + SSR-данные

Посмотреть состояние ошибки: временно поменяйте путь в `Goals.tsx` на `"/goals?fail=1"`.

## TODO

- [ ] Ссылки на APK (Яндекс Диск, GitHub) в `components/Sections.tsx`
- [ ] Скриншоты шагов и hero, SVG-иконки в карточках
- [ ] ESLint, Vitest, Playwright
- [ ] Zustand и TanStack Query, когда появятся реальные данные
- [ ] CI (GitHub Actions) и деплой
