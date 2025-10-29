# Огляд структури лендінгу Ksef

Цей конспект допоможе швидко зорієнтуватися в коді та знайти потрібні вузли для внесення змін.

## Точка входу та режим запуску
- `src/main.tsx` — монтує React-додаток у DOM, підтягує глобальні стилі (`main.css`, `index.css`) і огортає все в `ErrorBoundary` (`src/ErrorFallback.tsx` для продакшн-помилок).
- Основний компонент — `src/App.tsx`. Він відповідає за перемикання між трьома станами (`home`, `contacts`, `privacy`) та керує модалкою контактів.

## Перемикання сторінок і навігація
- Локальний стейт `currentView` у `App` визначає, що рендерити: лендінг, сторінку контактів (`ContactPage`) чи політику конфіденційності (`PrivacyPolicy`).
- Для уникнення повноцінного роутера використано умовний рендеринг і передавання колбеків:
  - `Header` і `Footer` отримують хендлери `onNavigateHome`, `onNavigateContacts`, `onPrivacyClick`.
  - Під час кліку на внутрішні секції (`features`, `pricing`, `faq`, `product`) `Header`/`Footer` повертають користувача в режим `home` і лише потім виконують прокрутку (подвійний `requestAnimationFrame`).
- `useSmoothScroll` (`src/hooks/useSmoothScroll.ts`) навішує обробники на всі `a[href^="#"]`, забезпечуючи плавну прокрутку.

## Основні секції лендінгу (`src/components`)
- `Header.tsx` — адаптивна шапка з меню та CTA. Працює на `framer-motion` для анімацій, показує мобільне меню через `AnimatePresence`.
- `Hero.tsx` — перший блок з великим поясненням, статистикою та маскотом `OwlMascot`. Приймає `onContactClick`.
- `ProductDescription.tsx`, `Features.tsx`, `Pricing.tsx`, `SocialProof.tsx`, `FAQ.tsx`, `CTA.tsx` — тематичні секції, кожна використовує `useInView` для старту анімацій при появі в viewport.
- `Footer.tsx` — містить навігацію по секціях, контактну інформацію та лінки на політику/контакти.

## Окремі сторінки та модулі
- `ContactPage.tsx` — окрема сторінка з детальними каналами комунікації і кнопкою «Назад» (працює через `onBackClick`). Може відкривати контактну модалку.
- `PrivacyPolicy.tsx` — статична сторінка з контентом, що бере текст із `useTranslation`.
- `ContactModal.tsx` — форма заявки, локальна валідація, тости (`sonner`). Відкривається з різних CTA.
- `CookieConsent.tsx` — банер cookie, state у `localStorage`.
- `ScrollToTop.tsx` — кнопка прокрутки вгору з маскотом, lazy-навантажується разом із `CookieConsent`.

## Хуки та утиліти
- `useInView` (`src/hooks/useInView.ts`) — обгортка над `IntersectionObserver`, повертає ref та прапорець видимості.
- `useTranslation` (`src/hooks/useTranslation.ts`) — простий key-value словник українською; зручно розширювати/шукати текстові константи.
- `useLocalStorage` (`src/hooks/useLocalStorage.ts`) — синхронізує стан із `localStorage`, використовується у cookie-банері.
- `smoothScrollToElement` та `smoothScrollToTop` (`src/lib/smoothScroll.ts`) — допоміжні функції для прокрутки з урахуванням офсету.

## UI-примітиви та стилі
- Компоненти в `src/components/ui` базуються на shadcn/ui (Button, Card, Dialog тощо) і використовують Tailwind-класи.
- Загальні стилі: `src/index.css`, `src/main.css`, плюс Tailwind-конфіг (`tailwind.config.js`).
- Більшість анімацій побудовано на `framer-motion`; декоративні елементи — `ParallaxBackground`, `FloatingElements`, `OwlMascot`.

## Швидкі поради
- Шукайте текст у `useTranslation` замість жорстко закодованих рядків.
- Для додавання нової секції на лендінгу дотримуйтесь патерну: окремий компонент + `useInView` для анімацій.
- Усі CTA повинні викликати `openContactModal` із відповідним описом сервісу.
- Перевіряйте поведінку в кожному з трьох режимів `App` — щоб навігація, заголовки та модалки працювали послідовно.

## Build & Dev
- Встановлення: `npm install`.
- Розробка: `npm run dev`.
- Продакшн-збірка: `npm run build`.
