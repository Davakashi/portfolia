# portfolia

Single-page developer portfolio for Davaajargal Tumurtogoo (Davakashi). Next.js 15 App Router + TypeScript + Tailwind v4.

## Commands

- `npm run dev` / `npm run build` / `npm start`
- `npm run lint`, `npm run typecheck`, `npm test` (Node's built-in runner on `lib/*.test.ts`)
- `npm run format`. A Husky pre-commit hook runs lint-staged (prettier + eslint --fix).

## Layout

- `data/`: all copy and content (site, about, education, skills, projects, experiences). Edit content here, not in components.
- `app/page.tsx`: composes the page. `app/layout.tsx`: fonts, metadata, pre-paint theme script.
- `app/api/contact/route.ts`: contact form → Resend REST API. Validation lives in `lib/contact.ts` (route files may only export handlers).
- `components/ui-provider.tsx`: shared client state (theme, menu, command palette, project modal, toast) + global shortcuts.
- `components/effects.tsx`: all page-wide motion, driven by data attributes (`data-reveal`, `data-stagger`, `data-scramble`, `data-count`, `data-speed`, `data-tl`, `data-section`, `data-glow`, `data-tilt`, `data-magnetic`). Add the attribute in markup; don't write new observers.
- `components/sections/*`: one file per section. `components/chrome.tsx`: nav, rail, intro, ambient background.
- `design_handoff_portfolio/`: design reference (README + `Portfolio v2.dc.html`). It is the spec for colors, type, spacing and timings. Its images were moved into `public/`, so the HTML shows broken images.

## Conventions

- Design tokens are CSS variables in `app/globals.css`, exposed to Tailwind as `bg-bg`, `text-fg`, `text-muted`, `border-line`, `text-cyan`, `font-display`, `font-mono`, etc. Don't hardcode theme colors; fixed colors (terminal, code card) are intentional.
- Elements whose `transform` is set from JS (progress bar, parallax, tilt, magnetic, hero) must not use Tailwind `scale-*`/`translate-*`/`rotate-*`: in v4 those set separate CSS properties that stack with the JS transform.
- `@layer base` holds element styles. Unlayered CSS beats Tailwind utilities, so keep new rules in a layer unless they must win.
- Every motion must respect `prefers-reduced-motion`: CSS handles animations/transitions globally; JS checks `prefersReducedMotion()` from `lib/motion.ts`.
- Scramble labels must be a single text node: write `{"01. // about"}`, not `01. {"// about"}`.
- Prettier: 120 cols, double quotes, sorted imports.

## Env

See `.env.example`. Without `RESEND_API_KEY`, dev logs contact messages; production returns 503.
