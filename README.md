# Sunny Harvest Renewable Energy — Vite + React

This is a 1:1 recreation of the original Next.js "Sunny Harvest Training Institute" website, rebuilt with **React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + React Router**.

## What changed from the Next.js version (implementation only, not visuals)

- `next/link` → `react-router-dom`'s `Link`, with a client-side `<Routes>` table in `src/App.tsx` mirroring the old `app/` folder routes (`/`, `/about`, `/courses`, `/gallery`, `/testimonials`, `/blog`, `/contact`).
- `next/image` → plain `<img>` tags (same `src`, sizing, and classes).
- Next's per-page `metadata` export → a tiny `usePageMeta` hook that sets `document.title` and the meta description on mount.
- `app/layout.tsx` → `index.html` (fonts, meta tags) + `src/main.tsx` (root render, router provider).
- Removed `@vercel/analytics` and the unused shadcn `ui/button.tsx` (it wasn't referenced by any page — everything uses `AnimatedButton`).

Every component, page, animation, color token, and copy string is otherwise unchanged.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/          shared UI (navbar, footer, glass-card, animated-button, etc.)
  components/sections/ page sections (hero, about, courses, gallery, testimonials, blog, contact)
  pages/                one file per route, composes Navbar + section + Footer
  lib/                  utils.ts (cn helper), animation.ts (framer-motion variants),
                         use-page-meta.ts, scroll-to-top.tsx
  App.tsx               route table
  main.tsx              app entry, wraps App in BrowserRouter
  index.css             all original Tailwind theme tokens + custom animations/utilities
public/                 all original images/icons, unchanged
```
