# Nothing — Адаптивний лендінг (Лабораторна робота №10, Варіант 2)

- **Варіант:** 2 — макет **Nothing (сторінка v2 Nothing)**, методологія **BEM + ITCSS**
- **Макет Figma:** сторінка `v2 Nothing` (`320px` / `744px` / `1260px`)
- **Демо (GitHub Pages):** `https://valentinedarks.github.io/landing-nothing/`

---

## Команди запуску

```bash
npm install        # встановлення залежностей
npm run dev        # запуск локального dev-сервера Vite
npm run build      # продакшн-збірка у папку dist/ (без власного JS)
npm run preview    # попередній перегляд зібраного dist/
npm run images     # генерація AVIF, WebP та JPG у кількох ширинах із src/assets/raw-images/
npm run lint       # перевірка Stylelint та Prettier
npm run format     # автоформатування всіх файлів проєкту
```

---

## Декомпозиція сторінки на BEM-блоки

Сторінка розбита на незалежні перевикористовувані компоненти з префіксами шарів ITCSS (`o-` для об'єктів, `c-` для компонентів, `u-` для утиліт):

- `o-container` — центрування контенту та бічні поля (`20px` / `72px` / `120px`, `max-width: 1260px`).
- `o-grid` — модульна 2/6/12-колонкова CSS Grid-сітка (з модифікатором `o-grid--debug`).
- `c-hero` — повноширинний перший екран із кадруванням фото через `<picture>` + `object-fit: cover` та головним заголовком `h1`.
- `c-header` — верхня панель навігації: логотип, посилання на телефон із hover-появою номера та перемикач меню без JavaScript.
- `c-menu` — повноекранне навігаційне меню-оверлей (`#E5E6E8`) на `:checked ~ .c-menu`.
- `c-section` — універсальна обгортка секцій із типографікою заголовків (`c-section__title`, модифікатор `c-section__title--flush`).
- `c-recommended` / `c-product-card` — сітка рекомендованих товарів (`Phone (1)`, `Ear (2)`, `Ear (stick)`).
- `c-categories` / `c-category` — асиметрична галерея категорій (`8+4` / `4+8` колонок на десктопі, `4+2` / `2+4` на планшеті, `1+1` на мобільному) з модифікатором `c-category__photo--narrow`.
- `c-banner` — повноширинний декоративний текстурний банер фіксованої висоти (`200px` / `400px` / `460px`).
- `c-about` — секція «About us» із двоколонковою сіткою на планшеті та десктопі.
- `c-contacts` / `c-form` — форма зворотного зв'язку з HTML-валідацією (`:user-invalid`, `:focus-visible`) та контактними даними (`tel:`, `mailto:`).
- `c-button` — інтерактивна кнопка зі станами `default`, `:hover`, `:active`, `:focus-visible`.
- `c-icon` — векторна SVG-іконка зі спрайту (`c-icon--logo`, `c-icon--action`).
- `u-visually-hidden` — утилітарний клас для доступного приховування елементів від візуального перегляду.

---

## Архітектура стилів (BEM + ITCSS)

Організація SCSS побудована за принципом **перевернутого трикутника ITCSS** (від загальних налаштувань до високоспецифічних утиліт), підключених у `src/styles/main.scss` строго по порядку:

1. **`1-settings/`** — дизайн-токени макета: палітра кольорів (`$colors`), шрифтові гарнітури (`Space Grotesk`, `Space Mono`), брейкпоінти (`320px`, `744px`, `1260px`), параметри сітки та радіуси. Не генерує CSS.
2. **`2-tools/`** — SCSS-функція `rem($px)` (на базі `sass:math`) та міксини `mq($bp)` (_mobile first_), `focus-ring()`, `flex-center()`. Не генерує CSS.
3. **`3-generic/`** — генерація CSS custom properties (`--color-*`) у `:root`, `box-sizing: border-box` та базовий reset.
4. **`4-elements/`** — стилізація голих HTML-тегів (`body`, `h1–h3`, `a`, `img`, `svg`) без класів.
5. **`5-objects/`** — структурні об'єкти без візуального оформлення з префіксом `o-` (`.o-container`, `.o-grid`).
6. **`6-components/`** — ізольовані BEM-блоки з префіксом `c-` (один блок — один `_partial.scss`). Вкладеність обмежена до `<= 3` рівнів, відсутні `#id` та `!important`, зовнішні відступи задаються через мікси батьківських блоків.
7. **`7-utilities/`** — допоміжні утилітарні класи з префіксом `u-` (`.u-visually-hidden`), єдиний шар із дозволеним `!important` у конфігурації Stylelint.

---

## Модульна сітка

| Ширина фрейму      | Колонки | Ширина колонки | Gutter | Margin (поля) | Контентна область |
| ------------------ | ------- | -------------- | ------ | ------------- | ----------------- |
| `320px` (Mobile)   | `2`     | `130px`        | `20px` | `20px`        | `280px`           |
| `744px` (Tablet)   | `6`     | `80px`         | `24px` | `72px`        | `600px`           |
| `1260px` (Desktop) | `12`    | `63px`         | `24px` | `120px`       | `1020px`          |

Сітка реалізована об'єктом `.o-grid` на `display: grid` з адаптивною кількістю колонок через міксин `@include mq('md')` та `@include mq('lg')`. Дочірні блоки розміщуються по колонках через `grid-column: span N` / `grid-column: start / end`.

---

## Перевірка якості (скриншоти)

### 1. PerfectPixel (накладання на макет)

- **320px:** `![PerfectPixel 320](docs/screenshots/pp-320.png)`
- **744px:** `![PerfectPixel 744](docs/screenshots/pp-744.png)`
- **1260px:** `![PerfectPixel 1260](docs/screenshots/pp-1260.png)`

### 2. W3C Markup Validation Service (0 помилок)

- `![W3C Validator](docs/screenshots/w3c-validator.png)`

### 3. Google PageSpeed Insights (Mobile & Desktop: 90–100)

- **Mobile:** `![PageSpeed Mobile](docs/screenshots/pagespeed-mobile.png)`
- **Desktop:** `![PageSpeed Desktop](docs/screenshots/pagespeed-desktop.png)`
