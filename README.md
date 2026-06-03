# ReferBridge 🌉

> **Get referred. Get hired. Get mentored.**
> A verified referral & career-mentorship marketplace for tech and early-career professionals — built with **React + JavaScript + CSS**.

ReferBridge is a modern, fully responsive marketing/landing site. It connects job
seekers with **verified employee referrals** *and* **mentors** who help them get
interview-ready — so candidates don't just get noticed, they walk in prepared.

*(This is a frontend project inspired by referral marketplaces, with its own brand,
copy and a distinct "referrals + mentorship" positioning.)*

---

## ✨ Features

- **Fully responsive** — mobile-first, works from 320px phones to large desktops.
- **Sticky navbar** with scroll shadow + animated **mobile hamburger menu**.
- **Hero** with gradient background, floating cards and CTAs.
- **How It Works**, **Why Us** feature grid, and a **logo strip** of companies.
- **About** section with **animated count-up stats** (triggered on scroll).
- **Testimonials** carousel (prev/next + dots).
- **FAQ accordion** (smooth expand/collapse, one open at a time).
- **CTA banner** with email capture + rich **footer**.
- **Scroll-reveal animations** via `IntersectionObserver`, with
  `prefers-reduced-motion` support.
- No heavy UI libraries — just **React + plain CSS** (custom properties / design tokens).

---

## 🧱 Tech Stack

- [React 18](https://react.dev/) (functional components + hooks)
- [Vite](https://vitejs.dev/) (dev server + build)
- Plain **CSS** with CSS variables, Flexbox & Grid
- Google Fonts: Poppins + Inter

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
# open the printed localhost URL

# 3. Production build
npm run build

# 4. Preview the production build
npm run preview
```

---

## 📁 Project Structure

```
referbridge/
├── index.html
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css            # global styles + design tokens
    ├── hooks/
    │   └── useScrollReveal.js
    ├── data/
    │   ├── faqData.js
    │   ├── features.js
    │   └── testimonials.js
    └── components/
        ├── Navbar.jsx / .css
        ├── Hero.jsx / .css
        ├── Companies.jsx / .css
        ├── HowItWorks.jsx / .css
        ├── Features.jsx / .css
        ├── About.jsx / .css
        ├── Testimonials.jsx / .css
        ├── Faq.jsx / .css
        ├── CtaBanner.jsx / .css
        └── Footer.jsx / .css
```

---

## 🎨 Customizing

- **Colors / fonts:** edit the CSS variables at the top of `src/index.css`.
- **FAQ / features / testimonials:** edit the arrays in `src/data/`.
- **Company logos:** edit the list in `src/components/Companies.jsx`.

---

## 📦 Deploy

Works out of the box on **Vercel** or **Netlify** — import the repo and it auto-detects
Vite. For **GitHub Pages**, set `base: '/referbridge/'` in `vite.config.js` and deploy
the `dist/` folder.

---

## 📄 License

MIT — free to use and adapt.
