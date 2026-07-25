# Corepath

A premium B2B SaaS marketing site — React, Vite, CSS Modules, React Router, Framer Motion. No CSS frameworks.

## Stack

React · Vite · CSS Modules · React Router · Framer Motion · React Icons

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # preview the build
```

## Structure

```
src/
  components/   one folder per component (Component.jsx + Component.module.css)
  pages/        one folder per route
  layouts/      MainLayout (navbar, footer, global overlays)
  data/         all placeholder copy — edit these to rebrand
  styles/       variables.css (design tokens) + global.css (reset/base)
  hooks/ utils/ assets/
```

## Customizing

- **Design tokens** (colors, type, spacing, shadows) → `src/styles/variables.css`
- **Copy & content** → `src/data/*.js`
- **Nav & footer links** → `src/data/navigation.js`

## Pages

Home · Features · Pricing · Solutions · Customers · About · Blog (+ post) · Careers · Contact · Privacy · Terms · 404

## Notes

- Dark mode tokens exist in `variables.css` under `[data-theme='dark']` — no toggle UI wired up yet.
- `prefers-reduced-motion` is respected globally.
