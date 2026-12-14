<div align="center">

  # CARINA BOSIO — PORTFOLIO (2026)

  **Psychologist & Creative Frontend Developer**  
  *Technology provides the structure; psychology provides the meaning.*

  [![Live Demo](https://img.shields.io/badge/LIVE_DEMO-carina--bosio--dev.vercel.app-F83B3B?style=for-the-badge&logo=vercel&logoColor=white)](https://carina-bosio-dev.vercel.app/)
  [![React](https://img.shields.io/badge/React-18-141414?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
  [![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-141414?style=for-the-badge&logo=greensock&logoColor=88CE02)](https://gsap.com/)
  [![Google Gemini](https://img.shields.io/badge/Gemini_2.5_Flash-RAG_Copilot-141414?style=for-the-badge&logo=google-gemini&logoColor=4285F4)](https://ai.google.dev/)

</div>

---

## Overview

An editorial, scroll-driven portfolio engineered to bridge **clinical psychology** and **creative frontend architecture**. Rather than functioning as a static résumé, the platform delivers a tactile, high-contrast visual narrative (`#0b0b0b`, `#FFF1F1`, and crimson accent `#F83B3B`) paired with a persistent **Fullscreen Executive Dossier & RAG Copilot (`CARINA.AI`)** strictly grounded in verified career data.

* **Live Production:** [carina-bosio-dev.vercel.app](https://carina-bosio-dev.vercel.app/)
* **Brand Mark `{Ψ}`:** Combines software syntax braces `{ }` (architectural structure) with the Greek letter **Psi** `Ψ` (human behavior and cognitive UX).

---

## Key Features & Engineering Highlights

### 1. Editorial Motion, Global Contact Curtain & Smooth Scroll Pipeline
* **Lenis + GSAP ScrollTrigger Synchronization:** Inertia-driven smooth scrolling coupled with pinned timelines, scrubbed typography reveals, manual scroll restoration on boot, and 2D-rendered subpixel-rounded transforms to preserve crisp font rendering.
* **Crossfade Navigation & Persistent `● Contact` Pill (`Navbar`):** Concave edge scrim on scroll, programmatic crossfade section jumps (preventing visual jitter across pinned sections), a responsive full-screen menu overlay with an editorial Dossier card, and a persistent magnetic `● Contact` capsule that triggers the radial full-screen Contact curtain (`Email`, `LinkedIn`, `GitHub`, `CodePen`, `WhatsApp`, and `Resume`) from anywhere on the page.
* **Interactive Bio Switch (`Structure` vs. `Meaning`):** A stateful comparative toggle contrasting engineering discipline (React ecosystem, Clean Code, performance) with psychological principles (cognitive UX, friction reduction, emotional design).
* **Pinned Stacked Case Studies (`Selected Works`):** Four stacked project cards (*NuevaMente*, *Mentis AI*, *World Scroll*, *QualityTrack*) featuring dynamic accent theming, custom media frames (`ProjectMediaFrame`), interactive progress indices, and an SVG calligraphic guide pointing to the **Lab & Experiments** archive modal.

### 2. Fullscreen Editorial Dossier & `CARINA.AI` Slide-Over Drawer
* **Portal-Mounted Fullscreen Overlay (`ResumeDossierModal`):** Centralized modal state in `App.jsx` rendered via `createPortal` with a cinematic `clip-path` curtain reveal, container queries, pointer-tracking **Spotlight Cards**, a mobile horizontal index carousel, and instant official PDF download (`CARINA BOSIO - CV - 2026.pdf`).
* **Grounded RAG Copilot (`/api/chat.js`):** Slide-over split-screen drawer powered by **Gemini 2.5 Flash**, strictly anchored to verified academic, clinical, and engineering milestones (including 2026 Oracle Cloud AI and Google AI certifications). Includes interactive section citations and a **Job Fit Analyzer** mode.

### 3. Performance, Accessibility, SEO & Bilingual Architecture
* **Code-Splitting & Reduced Motion:** Lazy-loaded heavy modal chunks (`React.lazy` + `Suspense` for `ResumeDossierModal` and `LabModal`), screen-reader `aria-label` attributes for split-text animations, strict single-`<h1>` document hierarchy, and full `prefers-reduced-motion` support across GSAP and Lenis.
* **Technical SEO & Adaptive Branding:** Light/dark SVG favicons (`prefers-color-scheme`), PWA manifest (`site.webmanifest`), `robots.txt`, `sitemap.xml`, dynamic `<html lang>` synchronization, and Open Graph / Twitter Card metadata (`1200x630px`).
* **Instant `ES` / `EN` Internationalization:** Centralized dictionary (`src/data/translations.js`) covering UI labels, project case studies, Dossier sections, and AI system prompts without layout shifts.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Core** | React 18 (`lazy`, `Suspense`, `createPortal`), Vite, JavaScript (ES6+), Context API |
| **Motion & Scroll** | GSAP (`@gsap/react`, `ScrollTrigger`, `matchMedia`), Lenis Smooth Scroll |
| **Styling & UI** | Modular SCSS, Container Queries, Fluid Typography (`clamp()`), Custom SVG Vector Graphics |
| **AI & Serverless** | Vercel Serverless Functions (`/api/chat.js`), Google Gemini 2.5 Flash API, Strict RAG Grounding |
| **Performance & SEO** | Chunk Lazy-Loading, `prefers-reduced-motion`, Open Graph, `sitemap.xml`, `site.webmanifest` |

---

## Project Architecture

```text
my-portfolio-v2/
├── api/
│   └── chat.js                     # Serverless endpoint for CARINA.AI (Gemini 2.5 Flash)
├── public/
│   ├── CARINA BOSIO - CV - 2026.pdf
│   ├── favicon-dark.svg            # Adaptive {Ψ} mark (dark scheme)
│   ├── favicon-light.svg           # Adaptive {Ψ} mark (light scheme)
│   ├── og-cover.png                # 1200x630 social preview card
│   ├── robots.txt                  # Search engine crawler directives
│   ├── site.webmanifest            # PWA & mobile home screen manifest
│   └── sitemap.xml                 # Canonical XML sitemap
├── src/
│   ├── components/
│   │   ├── Bio/                    # Block-reveal quote & Structure/Meaning switch
│   │   ├── Contact/                # Radial contact curtain, micro-footer & ResumeDossierModal
│   │   ├── Hero/                   # Scroll-linked portrait & editorial typography
│   │   ├── Marquee/                # Dual kinetic typography ribbons
│   │   ├── Navbar/                 # Crossfade nav, persistent Contact pill & ES/EN switcher
│   │   ├── Projects/               # Pinned card stack, ProjectMediaFrame & LabModal
│   │   └── SplashScreen/           # Initial calligraphic signature reveal
│   ├── context/                    # LanguageContext & custom hooks
│   ├── data/
│   │   ├── projectsData.js         # Case studies & Lab experiments metadata
│   │   └── translations.js         # Bilingual copy & Dossier knowledge base
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

---

## Featured Case Studies

1. **NuevaMente** — B2B pedagogical authoring AI suite transforming dense technical documentation into 5-stage interactive learning journeys with strict RAG grounding and OCI persistence (*Hackathon ONE G10 – LATAM Finalist*).
2. **Mentis AI** — Institutional clinical assistant built with RAG architecture for context-aware knowledge retrieval and empathetic conversational flows.
3. **World Scroll** — Interactive editorial scrollytelling experiment powered by GSAP, Lenis, semantic intent search via Google Gemini, dynamic micro-reviews (*La Esencia*), and interactive cartography on serverless Neon PostgreSQL.
4. **QualityTrack** — End-to-end quality assurance and digital traceability suite featuring adaptive shop-floor interfaces (*Modo Planta*), built under agile Scrum simulation.

---

## Local Development

### Prerequisites
* Node.js `>= 18.x`
* npm or pnpm
* A Google Gemini API key (for testing `/api/chat.js` locally via Vercel CLI)

### Installation

```bash
# 1. Clone the repository
git clone [https://github.com/CariBosio/my-portfolio-v2.git](https://github.com/CariBosio/my-portfolio-v2.git)
cd my-portfolio-v2

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# Add your GEMINI_API_KEY inside .env

# 4. Run the development server
npm run dev
```

*(Optional)* To test the serverless `/api/chat` endpoint locally alongside Vite:

```bash
npx vercel dev
```

---

## Contact

**Carina Bosio** — Córdoba, Argentina (UTC-3)  
*Logic for machines, empathy for users.*

* **Portfolio:** [carina-bosio-dev.vercel.app](https://carina-bosio-dev.vercel.app/)
* **LinkedIn:** [linkedin.com/in/carina-susana-bosio-73621215b](https://www.linkedin.com/in/carina-susana-bosio-73621215b/)
* **GitHub:** [@CariBosio](https://github.com/CariBosio)
* **Email:** caribosio72@gmail.com