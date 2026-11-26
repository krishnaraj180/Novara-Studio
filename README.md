# NOVARA Studio — Creative Design Agency

NOVARA Studio is an original, responsive creative design agency homepage developed for a Next.js Developer Internship technical assignment. It demonstrates a maintainable App Router architecture, reusable React components, responsive editorial design, accessible interaction patterns, and production-minded frontend decisions.

## Live demo

Pending Vercel deployment. No production URL is claimed until deployment is completed and verified.

## Project preview

Screenshots will be added to `docs/screenshots/` after a browser capture of the completed application. The repository currently contains the actual local artwork used by the portfolio rather than unrelated reference images.

## Features

- Responsive single-page homepage with accessible navigation and skip link
- Editorial hero section with calls to action and animated artwork
- Four service cards: UI/UX Design, Web Development, Brand Identity, and Digital Marketing
- Four fictional portfolio concept projects with optimized `next/image` rendering
- Frontend-only contact form with name, email, and message validation
- Accurate demo confirmation; no message is sent
- Dark/light theme switching with persisted preference
- Framer Motion animations with reduced-motion support
- Local font and SVG assets with no external runtime asset dependency
- SEO metadata, Open Graph image generation, sitemap, robots route, and favicon
- Reusable layout, section, UI, form, provider, data, and type modules

## Technology stack

- Next.js 15 with the App Router
- React 19 and TypeScript 5
- Tailwind CSS 3 for responsive styling
- Framer Motion for interaction and reveal animations
- Lucide React for interface icons
- next-themes for theme switching and persistence
- ESLint with Next.js and TypeScript rules
- Vercel as the intended deployment platform

## Project architecture

```text
src/
├── app/                 App Router pages, metadata, error UI, sitemap, and robots
├── components/
│   ├── forms/           Interactive contact form and validation
│   ├── layout/          Navbar and footer
│   ├── providers/       Theme provider
│   ├── sections/        Hero, services, portfolio, and contact sections
│   └── ui/              Buttons, cards, motion, container, headings, and toggle
├── data/                Navigation, services, and portfolio content
├── lib/                 Shared utility functions
└── types/               Shared TypeScript domain types
public/
├── fonts/               Local display and body font files
├── icons/               Favicon asset
└── images/portfolio/    SVG concept artwork
```

Content is kept in `src/data`, while presentation is split into reusable components. This keeps the page composition readable and makes content changes independent from interaction logic. Server-rendered sections remain simple React components; theme, navigation, forms, and motion use Client Components only where browser state or APIs are required.

## Getting started

### Prerequisites

- Node.js 20 or newer (the project is built with Next.js 15)
- npm 10 or newer
- Git

### Installation

```bash
cd novara-studio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

After a verified repository is created, clone it first and then run the commands above from the project directory.

## Available scripts

```bash
npm run dev       # Start the development server
npm run build     # Create a production build
npm run start     # Serve the production build
npm run lint      # Run ESLint
npm run typecheck # Run TypeScript without emitting files
```

There are currently no automated unit or end-to-end test scripts configured, so test counts are not claimed.

## Environment variables

The application has one optional public variable:

| Variable               | Required                     | Purpose                                                                                                  |
| ---------------------- | ---------------------------- | -------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Only for production metadata | Absolute deployed URL used for `metadataBase`, canonical metadata, sitemap, and robots sitemap reference |

Copy `.env.example` to `.env.local` and replace the example value only after a real deployment URL exists. No secrets, credentials, API keys, backend services, or database connections are required.

## Design decisions

NOVARA uses an original visual identity built around high-contrast dark and light palettes, a lime accent, local typography, oversized editorial headings, grid lines, and restrained geometric motion. The layout is mobile-first and uses Tailwind breakpoints to adapt the navigation, service grid, portfolio grid, and contact form. Animations are intentionally lightweight and are disabled or reduced when the user prefers reduced motion.

## Performance and accessibility

- Portfolio artwork uses `next/image` with responsive sizing.
- Fonts are loaded through `next/font/local`.
- The page uses semantic sections, headings, labels, focus-visible states, and a skip link.
- The mobile menu exposes `aria-expanded`, `aria-controls`, and Escape-to-close behavior.
- Form errors are associated with fields using `aria-describedby` and `aria-invalid`.
- Motion components respect `prefers-reduced-motion`.

No Lighthouse scores are claimed yet; a production audit requires a verified deployed URL.

## Testing status

The configured validation commands are `npm run lint`, `npm run typecheck`, and `npm run build`. Manual browser verification should cover desktop, tablet, and mobile layouts, navigation, theme persistence, form validation, reduced motion, portfolio images, metadata routes, and the absence of horizontal overflow. Automated test tooling is not currently installed.

## Assumptions and limitations

- NOVARA Studio is a fictional design agency concept.
- Portfolio entries are fictional concept projects and use original local SVG artwork.
- The contact form demonstrates frontend validation only; it does not send email or persist submissions.
- No backend, database, authentication, payments, CMS, or unrelated infrastructure is required.
- Any future external assets must be used with appropriate licensing.

## Deployment

The intended deployment target is Vercel using its Next.js framework preset:

1. Import the verified GitHub repository into Vercel.
2. Keep the project root at the repository root and use the default Next.js build settings.
3. Add `NEXT_PUBLIC_SITE_URL` with the actual production URL.
4. Deploy and verify the homepage, metadata, `/sitemap.xml`, and `/robots.txt`.
5. Add the verified production URL to this README and the repository About section.

Deployment is pending until a GitHub repository and Vercel project are authorized and created.

## Author

Author and profile links are intentionally omitted until verified details are available.
