# ReferBridge — Frontend Build Workflow Document

> A complete plan/workflow for building an interactive, responsive, and attractive
> frontend (React + JavaScript + CSS) inspired by [reffconnect.com](https://reffconnect.com/),
> with a **different name** and a **slightly different context**.

---

## 1. Project Overview

**Platform Name:** ReferBridge
**Tagline:** *"Bridging talent to opportunity through trusted referrals."*

**What it is:**
ReferBridge is a **verified referral & career-growth marketplace**. Like Reffconnect,
it connects job seekers with opportunities through people-powered referrals — but the
context is shifted slightly:

| | Reffconnect (reference) | ReferBridge (our version) |
|---|---|---|
| Core idea | Verified job referrals & hiring marketplace | Verified referrals **+ career mentorship** |
| Focus region | India (general) | Tech, startups & early-career professionals |
| Extra angle | Job matching | Referral **+ guidance from insiders/mentors** |
| Audience | Job seekers, employers, referrers | Students, freshers, switchers, referrers, mentors |

This keeps the *same kind of platform* (a trust-based referral marketplace) while making
the brand, copy, and positioning clearly distinct.

**Three user types:**
1. **Seekers** — looking for jobs/referrals.
2. **Referrers** — employees who refer candidates from inside companies.
3. **Mentors** — (our differentiator) experienced folks who guide seekers.

---

## 2. Tech Stack

- **React** (functional components + hooks) — UI library.
- **JavaScript (ES6+)** — logic.
- **CSS** — styling (plain CSS Modules, or a single global + component CSS files).
- **Vite** — fast dev server & build tool (recommended over CRA).
- **React Router** — page navigation (Home / About / FAQ / Contact).
- **Optional helpers:**
  - `framer-motion` — smooth animations (interactivity).
  - `react-icons` — icons.
  - `AOS` (Animate On Scroll) — scroll reveal effects.

> Note: The requirement is React + JavaScript + CSS only. The libraries above are
> optional polish — the project works without them.

---

## 3. Design Goals (Interactive · Responsive · Attractive)

- **Responsive:** Mobile-first. Works on phone, tablet, desktop using Flexbox/Grid +
  media queries (breakpoints: 480px, 768px, 1024px, 1280px).
- **Interactive:** Hover effects, animated buttons, scroll-reveal sections, an
  accordion FAQ, a sticky navbar, smooth scrolling, and a mobile hamburger menu.
- **Attractive:** Clean modern look — clear hierarchy, generous spacing, a defined
  color palette, good typography, hero illustration/graphic, cards with shadows.

**Suggested color palette (different from Reffconnect's brand):**
- Primary: `#2563EB` (blue) — trust.
- Accent: `#10B981` (green) — growth/success.
- Dark text: `#0F172A`
- Light bg: `#F8FAFC`
- Use a gradient (`blue → teal`) for hero/CTA highlights.

**Typography:** `Poppins` or `Inter` for headings, `Inter`/`system-ui` for body.

---

## 4. Site Structure / Pages

```
/            → Home (landing page)
/about       → About section/page
/faq         → FAQ section/page
/contact     → Contact (optional)
```

Can be built as a **single-page scroll site** (sections on one page with anchor nav)
or **multi-page** with React Router. Recommended: single long landing page with
in-page sections (#home, #about, #how, #faq, #contact) — that matches the
reference-site feel and is simpler.

---

## 5. Page Sections (content plan)

### 5.1 Navbar (sticky)
- Logo "ReferBridge" + links: Home · How it Works · About · FAQ · Contact.
- "Get Started" / "Login" button.
- Hamburger menu on mobile.

### 5.2 Hero Section
- Big headline: *"Get referred. Get hired. Get mentored."*
- Sub-text describing the platform.
- Two CTA buttons: **"Find a Referral"** and **"Become a Referrer"**.
- Hero image/illustration on the right (or background gradient).
- Small trust stats: e.g., "10,000+ referrals · 500+ companies · 1,200+ mentors".

### 5.3 How It Works (3-step)
Cards: 1) Create profile → 2) Connect with a referrer/mentor → 3) Get referred & hired.

### 5.4 Features / Why ReferBridge
Grid of feature cards: Verified referrers, Mentorship support, Trusted companies,
Track your applications, Privacy-first.

### 5.5 Categories / Companies
Logos or chips of industries/companies (placeholder logos).

### 5.6 Testimonials
Slider/cards with seeker + referrer success stories.

### 5.7 About Section  ← **required**
- Mission statement, the story, "what makes us different" (the mentorship angle),
  team/values, maybe a stats counter (animated numbers).

### 5.8 FAQ Section  ← **required**
- **Accordion** (click question → answer expands). Questions like:
  - How does ReferBridge work?
  - Is using ReferBridge free?
  - How are referrers verified?
  - What is the mentorship feature?
  - Is my data safe?
  - How do I become a referrer/mentor?

### 5.9 Call-to-Action banner
Full-width gradient band: "Ready to get referred? Join ReferBridge today" + button.

### 5.10 Footer
Links, social icons, copyright, contact email.

---

## 6. Component Breakdown (React)

```
src/
├── components/
│   ├── Navbar.jsx          + Navbar.css
│   ├── Hero.jsx            + Hero.css
│   ├── HowItWorks.jsx      + HowItWorks.css
│   ├── Features.jsx        + Features.css
│   ├── Companies.jsx       + Companies.css
│   ├── Testimonials.jsx    + Testimonials.css
│   ├── About.jsx           + About.css
│   ├── Faq.jsx             + Faq.css      (accordion logic with useState)
│   ├── CtaBanner.jsx       + CtaBanner.css
│   └── Footer.jsx          + Footer.css
├── data/
│   ├── faqData.js          (array of {question, answer})
│   ├── features.js
│   └── testimonials.js
├── assets/                 (images, logo, illustrations)
├── App.jsx                 (assembles all sections)
├── App.css / index.css     (global styles, variables, resets)
└── main.jsx                (entry point)
```

**Key interactive logic:**
- `Faq.jsx` → `useState` to track open index; toggle answer visibility.
- `Navbar.jsx` → `useState` for mobile menu open/close; scroll listener for sticky shadow.
- Scroll-reveal → `AOS` or `IntersectionObserver`.
- Smooth scroll → CSS `scroll-behavior: smooth` + anchor links.

---

## 7. Development Workflow (step-by-step)

**Phase 0 — Setup**
1. `npm create vite@latest referbridge -- --template react`
2. `cd referbridge && npm install`
3. Install optional libs: `npm install react-router-dom react-icons framer-motion aos`
4. Set up folder structure (section 6), add global CSS variables (colors/fonts).

**Phase 1 — Layout skeleton**
5. Build `Navbar` + `Footer` (the frame).
6. Build `Hero` with static content.
7. Make sure routing/anchors work.

**Phase 2 — Content sections**
8. Build `HowItWorks`, `Features`, `Companies`, `Testimonials`.
9. Build the **About** section.
10. Build the **FAQ** accordion (pull from `faqData.js`).
11. Build `CtaBanner`.

**Phase 3 — Responsiveness**
12. Add media queries for each component (mobile-first).
13. Test on 375px, 768px, 1024px, 1440px widths.
14. Implement mobile hamburger menu.

**Phase 4 — Interactivity & polish**
15. Add hover/transition effects on buttons & cards.
16. Add scroll-reveal animations.
17. Add animated stat counters in About.
18. Cross-browser check, fix spacing/colors.

**Phase 5 — Finalize**
19. Replace placeholder text/images with final content & logo.
20. Lighthouse check (performance, accessibility, responsiveness).
21. Build: `npm run build`.

---

## 8. GitHub Workflow

1. Create a new repo on GitHub: **`referbridge`** (public).
2. In the project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: ReferBridge frontend setup"
   git branch -M main
   git remote add origin https://github.com/<username>/referbridge.git
   git push -u origin main
   ```
3. Add a `.gitignore` (Vite template includes one — ignore `node_modules`, `dist`).
4. Commit per phase (meaningful messages: "Add Hero section", "Add FAQ accordion",
   "Make navbar responsive", etc.).
5. Add a `README.md` describing the project + how to run it.

**Optional deploy (free):**
- **Vercel** or **Netlify** → connect GitHub repo → auto-deploy on push.
- Or **GitHub Pages** with `vite` base path config.

---

## 9. Milestones / Timeline (suggested)

| Day | Goal |
|-----|------|
| 1 | Setup + Navbar + Hero + Footer |
| 2 | How It Works + Features + Companies |
| 3 | About + FAQ + Testimonials + CTA |
| 4 | Full responsiveness + mobile menu |
| 5 | Animations, polish, content, deploy + GitHub push |

---

## 10. Deliverables Checklist

- [ ] Responsive on mobile / tablet / desktop
- [ ] Sticky navbar + mobile hamburger menu
- [ ] Hero with CTAs
- [ ] How It Works section
- [ ] Features section
- [ ] **About section** (with the mentorship differentiator)
- [ ] **FAQ section** (accordion)
- [ ] Testimonials
- [ ] CTA banner + Footer
- [ ] Hover/scroll animations (interactive feel)
- [ ] Distinct branding (name, colors, copy) ≠ Reffconnect
- [ ] Pushed to GitHub with README

---

*This document is the plan only. Next step: scaffold the Vite + React project and
build section by section following Phase 0 → 5 above.*
