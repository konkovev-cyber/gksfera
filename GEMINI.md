# Сфера (`gksfera`) — инструкции проекта

- **Репозиторий и деплой:** рабочий каталог — `d:\sfera` (не `d:\!AiSite\gksfera`), ветка `main` → GitHub `konkovev-cyber/gksfera` → Vercel (`https://gksfera.vercel.app`). Все команды терминала выполнять после `Set-Location d:\sfera;`.
- **Стек:** Next.js 14.2 (App Router, ISR `revalidate = 60`), TypeScript, Tailwind CSS, Framer Motion, Lucide React, Supabase (DB + Storage).

## Ключевые файлы и правила
- `data/site.ts` — дефолтный контент и схема `siteConfig`. Любой новый ключ `siteConfig`, сохраняемый в БД, должен быть объявлен здесь, иначе `lib/content.ts` его не загрузит.
- `lib/content.ts` — кэшированный загрузчик (`unstable_cache` с тегом `"content"`). Любой API-роут админки после изменения данных обязан вызывать `revalidateTag("content")` и `revalidatePath("/", "layout")`.
- `lib/utils.ts` — общие хелперы (`cn`, `slugify`, `ldScript`, `safeHref`, `toTelHref`, `toAbsoluteUrl`). Для ссылок `tel:` использовать `toTelHref`, для URL в JSON-LD — `toAbsoluteUrl`.
- `app/globals.css` — токены светлой и тёмной тем. Сохранять контраст WCAG AA в обеих темах и учитывать `prefers-reduced-motion` + `html[data-motion="paused"]`.
- `app/admin/page.tsx` — админ-панель; публичные плавающие слои (`FloatContact`, `CookieConsent`, `NewYearDecor`) должны скрываться при `pathname?.startsWith("/admin")`.

## Проверка и общение
- Перед пушем проверять: `npx tsc --noEmit`, `npm run lint`, `npm run build` в `d:\sfera`.
- Отвечать пользователю кратко на русском языке.
