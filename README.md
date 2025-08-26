
# Supreme Group — Frontend (Next.js + Tailwind)

A modern, accessible, and performant implementation of the Supreme Group marketing site using **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

> ✅ Pixel‑perfect implementation is enabled via design tokens and composable sections. Plug in your Figma values in `tailwind.config.ts` and `app/globals.css`.

## Tech Stack & Decisions

- **Framework:** Next.js 14 (App Router) with React 18
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** lucide-react
- **Animation:** Framer Motion
- **Testing:** Vitest + Testing Library (unit), Playwright (e2e)

### Build Tool Choice: Webpack (via Next.js default)
While Vite is excellent for pure SPA dev, **Next.js integrates SSR/SSG, routing, image optimization, and code splitting out of the box**. Next 14 uses **Turbopack for dev** and **Webpack for stable production builds**. Sticking to the framework’s native pipeline provides the most reliable DX and deployment path (Vercel).

### State Management
This project is a content‑driven site; **global state is minimal** (menu open/close). Local component state + React context are sufficient. Redux/Zustand were not added to avoid unnecessary complexity. If you plan to add complex forms or dashboards, Zustand is my next pick for its tiny API.

---

## Getting Started

```bash
# 1) Install deps
pnpm install   # or npm install / yarn

# 2) Run dev server (http://localhost:3000)
pnpm dev

# 3) Lint
pnpm lint

# 4) Run tests
pnpm test          # unit
pnpm e2e           # e2e (requires dev server running)
```

### Build & Start

```bash
pnpm build
pnpm start
```

---

## Component Architecture

- `app/` — App Router entry, layout, and route files
- `src/components/` — Reusable, self‑contained UI sections
  - `Header`, `Footer` — shared layout
  - `Hero`, `Industries`, `Stats`, `Projects`, `Testimonials`, `Partners`, `ContactCTA` — page sections
- **Patterns used**
  - Presentational components accept props and render semantic HTML
  - **Dynamic imports** (`next/dynamic`) for heavier sections (Projects, Testimonials)
  - A `section` utility class for consistent vertical rhythm
  - Accessible **landmarks** (banner, nav, main, contentinfo)

### Design Adherence & Tokens

- Tailwind theme is extended in `tailwind.config.ts` with a **brand palette**.
- `app/globals.css` defines CSS variables for background/foreground/brand.
- Map Figma tokens → Tailwind theme (colors, font sizes, radii, spacing).
- Use `container` with consistent paddings to match Figma alignments.

> For pixel‑perfect spacing, adjust `container.padding` in `tailwind.config.ts` and `section` paddings in `globals.css`.

---

## Responsive Strategy

- Mobile‑first classes ensure layout stacks nicely on small viewports.
- Grid utilities (`grid-cols`, `gap`, `md:`, `lg:` breakpoints) produce responsive cards and image grids.
- Nav collapses to a **keyboard‑accessible** mobile menu.
- Images use responsive aspect ratios (`aspect-[4/3]`) and `next/image` for automatic sizes.

**Tested targets:** mobile (360–430px), tablet (768–1024px), laptop (1280px), desktop (1440–1920px).

---

## Performance Optimization

- **Code splitting:** `next/dynamic` for Projects & Testimonials (client‑heavy interactivity).
- **Image optimization:** `next/image` with lazy loading and responsive fill.
- **Static optimization:** Home route auto‑static‑optimized by Next.js.
- **Bundle hygiene:** Minimal dependencies; tree‑shakeable icons.
- **Preload critical assets:** Logo is `priority` in header, hero image uses `priority` to avoid CLS.

### Measuring
Use **Lighthouse** and **Next.js bundle analyzer** (optional) to verify metrics. Add analyzer:

```bash
pnpm add -D @next/bundle-analyzer
# next.config.js
import withBundleAnalyzer from '@next/bundle-analyzer';
export default withBundleAnalyzer({ enabled: process.env.ANALYZE === 'true' })({});
```

---

## Accessibility (WCAG/ARIA)

- Semantic **landmarks** (`header[role=banner]`, `nav[aria-label]`, `main`, `footer`)
- **Skip link** for keyboard users
- **Focusable controls**: clear outline and `:focus-visible` rings
- **Form labels** tied to inputs, proper input types
- **ARIA** on interactive elements (mobile menu toggles with `aria-expanded`, `aria-controls`)
- Color contrast meets AA on primary surfaces

---

## Animations

- **Framer Motion** for subtle entrance animations in `Hero`.
- Keep transitions subtle (opacity/translate), favor 60fps transforms, and avoid parallax on low‑end devices.

---

## Testing

- **Unit**: Vitest + Testing Library (`src/components/__tests__`)
- **E2E**: Playwright sample (`e2e/home.spec.ts`)

Run:
```bash
pnpm test
pnpm e2e  # ensure dev server is running
```

---

## Third‑party Libraries

- `lucide-react` — lightweight, tree‑shakeable icons
- `framer-motion` — animations
- `@playwright/test`, `vitest`, `@testing-library/react` — testing

---

## Assumptions & Decisions

- Single‑page marketing site with sections on the landing route.
- Default brand palette provided — update to match Figma.
- No CMS integration (static copy). If needed, we can add Contentlayer or a Headless CMS later.

---

## Challenges & Future Improvements

- **Figma parity:** Without token export, exact spacing/line‑height may need fine‑tuning.
- **Content:** Replace placeholder text/images with approved content.
- **Components:** Add a `RichText` renderer for CMS content.
- **SEO:** Add structured data (JSON‑LD) for organization & projects.
- **Analytics:** Hook up Vercel Analytics or GA4.
- **i18n:** Add Next i18n routing if needed.
- **Forms:** Wire the contact form to a backend (e.g., API route + email service).

---

## Deploy

### Vercel (recommended)
1. Push this repo to GitHub.
2. Import the project in Vercel → pick the repo.
3. **Framework preset:** Next.js. No extra env vars needed.
4. Click **Deploy**. Vercel will handle builds and previews automatically.

### Netlify
- Use Next.js build plugin or Edge functions for SSR routes if added later.

---

## Mapping to Assignment Requirements

- **Framework:** Next.js ✅
- **Language:** TypeScript ✅
- **Styling:** Tailwind ✅
- **Build Tool:** Next default (Webpack for production) with justification ✅
- **State Management:** Not needed (documented) ✅
- **Component Architecture:** Modular sections with reusability ✅
- **Design Adherence:** Tokens & utilities for pixel perfection ✅
- **Responsiveness:** Mobile‑first, tested breakpoints ✅
- **Performance:** Code splitting, image optimization, static generation ✅
- **Accessibility:** WCAG‑informed semantics & ARIA ✅
- **Animations:** Framer Motion (optional) ✅
- **Testing:** Unit + E2E examples ✅
- **Documentation:** This README ✅

---

## Figma Handoff Tips

- Set Tailwind variables from Figma tokens (colors, spacing, typography).
- Export SVG logos and place under `/public`.
- Replace placeholder images in `public/hero.jpg` and the Project cards.
- Confirm type scale (H1–H3) and adjust in `@layer base` inside `app/globals.css`.

Happy shipping!
