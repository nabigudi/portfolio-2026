# Nabila Gudiño Ochoa — Portfolio

## The project

This site is a cleaner, newer version of my personal portfolio. It replaces an older React SPA with a focused Next.js app: bilingual content, a clearer home layout, and the same story (experience, projects, education, and contact) in a maintainable structure.

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

You can access the repo here: [https://github.com/nabigudi/portfolio-2026](https://github.com/nabigudi/portfolio-2026).

### Goals and how this version was built

This is not a take-home challenge with a fixed brief, but it does follow a deliberate process:

- **Redesign first:** I used Claude to refine the narrative and shape mockups (desktop and mobile) before coding. Those layouts drove the home page sections: hero, status, hiring summary, and explore cards.
- **Build faster with AI-assisted dev:** I used **Cursor** for implementation—scaffolding routes, locale files, components, and iterations—so I could spend more time on copy, structure, and polish than on boilerplate.
- **Keep what still works:** Content and tone carry over from my [previous portfolio](https://github.com/nabigudi/portfolio-react) (roles, projects, contact details), updated for a Senior Frontend Engineer profile and the last few years of work.
- **Match the new design system:** Light violet background, violet primary, and yellow accents; dark mode with the same token set via [shadcn/ui](https://ui.shadcn.com/) theme variables.

**Scope and features:**

- Localized routes: **English** (`/en`) and **Spanish** (`/es`), with `/` redirecting to `/en`.
- Pages: **Home**, **About**, **Experience**, **Projects**, **Education**, **Contact**.
- Home layout from the redesign prototype (flex hero, “right now” card, hiring card, section links).
- Experience cards include role highlights and a **stack** line per job.
- Light / dark theme toggle and EN / ES language toggle in the header.
- Résumé download from `public/Resume-Nabila-Gudino-Ochoa.pdf`.
- Responsive layout (mobile stacks; desktop uses multi-column sections on the home page).

_Add screenshots of the redesign mockup and/or the live site here when you publish the repo._

## The skeleton

The tooling and criteria used for this project were:

- **Next.js** (App Router, `create-next-app`)
- **TypeScript**
- **Tailwind CSS** v4 (with Turbopack CSS pipeline)
- **shadcn/ui** (Button, Card, Toggle Group, shared `Link` styles)
- **next-themes** (class-based light / dark mode)
- **lucide-react** (theme icons)
- **pnpm** (package manager)
- **ESLint** (`eslint-config-next`)
- **Geist** sans / mono via `next/font`
- **JSON locale files** (`app/locales/en.json`, `app/locales/es.json`)
- **Responsive Web Design**
- **Vercel** _(planned deployment platform)_

## How to run the app?

Install dependencies and start the dev server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The app redirects to [http://localhost:3000/en](http://localhost:3000/en) (default locale).

Other scripts:

```bash
pnpm build   # production build
pnpm start   # run production server locally
pnpm lint    # ESLint
```

_Add a live URL here after you deploy, e.g. `https://your-portfolio.vercel.app`._

## How it works?

- **`app/[lang]/`**: All user-facing pages live under a language segment (`en` or `es`). Content comes from the matching locale JSON file via `getLocale()` in [`app/[lang]/locales.ts`](app/[lang]/locales.ts).
- **`proxy.ts`**: Unprefixed paths (e.g. `/`, `/projects`) redirect to `/en/...`.
- **Home**: Server-rendered sections from `home` keys in the locale files; explore links route to Experience, Projects, Education, and About.
- **Contact**: Email CTA plus LinkedIn and GitHub links with small inline SVG icons (brand icons are not provided by Lucide).
- **Theming**: CSS variables in [`app/globals.css`](app/globals.css) map to Tailwind utilities (`background`, `primary`, `secondary`, etc.) for light and `.dark` modes.

## Next steps

- **Deploy** to Vercel (or similar) and wire the production URL in this README.
- **Project thumbnails** on the projects page (assets from the older portfolio).
- **Open Graph / metadata** per page and locale.
- **Analytics** (optional, privacy-conscious).
- **Contact form** (e.g. server action or third-party) if email-only contact is not enough.