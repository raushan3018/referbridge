# ReferUp — Mission & FAQ

A focused two-page React app built for the assignment: a **Mission page** and a
**FAQ page**. Built with **React + JavaScript + CSS**, using React Router for
navigation and CSS Modules for scoped, production-grade styling.

> Scope is intentionally limited to the **two assigned pages** (Mission + FAQ).
> A minimal navbar and footer exist only to navigate between them — there is no
> landing page, hero, testimonials, or CTA sections.

---

## ✨ What's included

- **Mission page** (`/mission`, also the index route) — mission statement, the story,
  and core values.
- **FAQ page** (`/faq`) — a reusable accordion (one panel open at a time, smooth
  expand/collapse).
- **Shared layout** — minimal sticky navbar (with responsive hamburger menu) + footer.
- **One global theme** — all colours and fonts come from a single
  `src/styles/theme.css` (the "family" palette), so the look is consistent everywhere.
- Subtle scroll-reveal animations with `prefers-reduced-motion` support.

---

## 🧱 Tech Stack

- [React 18](https://react.dev/) + [React Router 6](https://reactrouter.com/)
- [Vite](https://vitejs.dev/) (dev server + build)
- **CSS Modules** for component-scoped styles
- Global design tokens (CSS custom properties)
- Google Fonts: Poppins (headings) + Inter (body)

---

## 📁 Project Structure (production standard)

```
src/
├── main.jsx                      # entry — mounts router + global styles
├── App.jsx                       # route definitions (Mission + FAQ)
├── assets/                       # static assets
├── styles/
│   ├── theme.css                 # ★ single source of truth: family colours + fonts
│   └── global.css                # resets, base styles, shared utilities
├── components/
│   ├── layout/                   # app shell
│   │   ├── Layout.jsx  + .module.css
│   │   ├── Navbar.jsx  + .module.css
│   │   └── Footer.jsx  + .module.css
│   └── ui/                       # reusable UI primitives
│       └── Accordion.jsx + .module.css
├── pages/                        # one folder-level component per route
│   ├── MissionPage.jsx + .module.css
│   └── FaqPage.jsx     + .module.css
├── data/
│   └── faqData.js                # FAQ content (separated from UI)
└── hooks/
    └── useScrollReveal.js        # reusable scroll-reveal hook
```

**Why this layout:** routes live in `pages/`, reusable pieces in `components/`
(split into `layout/` and `ui/`), all theming centralised in `styles/`, and content
(`data/`) kept separate from presentation — a standard, scalable React structure.

---

## 🎨 Theming

All colours and fonts are defined once in **`src/styles/theme.css`** as CSS variables
(e.g. `--color-brand`, `--font-heading`). Components reference these tokens only — change
a value there and it updates across the entire app, keeping the family palette consistent.

---

## 🚀 Getting Started

```bash
npm install
npm run dev       # start dev server
npm run build     # production build
npm run preview   # preview the build
```

---

## 📄 License

MIT
