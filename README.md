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

## TODO

- [ ] Ссылки на APK (Яндекс Диск, GitHub) в `components/Sections.tsx`
- [ ] Скриншоты шагов и hero, SVG-иконки в карточках
- [ ] ESLint, Vitest, Playwright
- [ ] Zustand и TanStack Query, когда появятся реальные данные
- [ ] CI (GitHub Actions) и деплой
