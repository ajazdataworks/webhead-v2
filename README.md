# Webhead Technologies (`webhead-v2`)

[![Production](https://img.shields.io/badge/Live-webhead.co.in-0369A1?style=flat-square)](https://webhead.co.in)
[![React](https://img.shields.io/badge/React-19.2.7-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.1.0-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.1-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Hosted_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)
[![Maintenance](https://img.shields.io/badge/Maintained-Active-16A34A?style=flat-square)](#maintenance--recent-updates)

Official web platform for **Webhead Technologies**—a technology, applied AI research, and professional services organization serving enterprises, academic institutions, and scholars across **India and the GCC region**.

---

## Table of Contents

- [Overview & Core Domains](#overview--core-domains)
- [Technology Stack](#technology-stack)
- [Implemented Features](#implemented-features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Serverless API Reference](#serverless-api-reference)
- [Deployment & DNS Configuration](#deployment--dns-configuration)
- [Engineering & Governance Standards](#engineering--governance-standards)
- [Roadmap & Feature Plans](#roadmap--feature-plans)
- [Maintenance & Recent Updates](#maintenance--recent-updates)
- [Contact & Offices](#contact--offices)

---

## Overview & Core Domains

Webhead Technologies delivers end-to-end digital transformation, specialized AI research & publication support, and workforce enablement across the following domains:

- **Applied AI Research & Academic Publications (Flagship Division):** End-to-end Machine Learning and Deep Learning research support for PhD scholars and Master's dissertations across any discipline, with proven work in LULC & Remote Sensing, Plant Disease & Agri-AI (Groundnut, Tomato, Apple, and orchard crops), Geoscience & Environmental Modeling, and Biomedical / Brain Tumor AI.
- **Artificial Intelligence & Intelligent Automation:** Generative AI, LLMs, RAG pipelines, computer vision, and intelligent workflow automation.
- **Enterprise Software Development:** Scalable web portals, ERP/CRM platforms, and modern full-stack digital ecosystems.
- **Cloud Computing & DevOps:** Cloud migration, containerization, Kubernetes orchestration, and CI/CD automation.
- **Cybersecurity & Compliance:** Security audits, zero-trust architecture, penetration testing, and governance.
- **Workforce Solutions & Professional Education (Webhead Academy):** Corporate training, industry-oriented bootcamps, faculty development, and vetted talent solutions.
- **Patent & Copyright Support:** Technical drafting and intellectual property filing assistance.
- **Conferences, Workshops, Seminars & Webinars:** Academic and enterprise event organization.
- **Strategic Technology Consulting:** Digital transformation roadmaps, FinOps, and architecture advisory.

---

## Technology Stack

| Layer | Technology | Version / Details |
| :--- | :--- | :--- |
| **UI Framework** | React | `19.2.7` (ESM, `"type": "module"`) |
| **Build Tool** | Vite | `8.1.0` |
| **Styling** | Tailwind CSS | `4.3.1` (`@tailwindcss/vite`) |
| **Routing** | React Router DOM | `7.18.0` (14 client-side routes) |
| **Animations** | Framer Motion | `12.42.0` |
| **Icons** | React Icons | `5.7.0` |
| **Serverless Backend** | Node.js API Routes | Vercel Serverless Functions (`/api/*`) |
| **Email Delivery** | Nodemailer | `10.0.16` via Hostinger SMTP |
| **Linting & Quality** | Oxlint | `1.69.0` |
| **Asset Optimization** | Sharp | Dev dependency for image/logo compression |
| **Hosting & CI/CD** | GitHub + Vercel | Auto-deploy from `main` branch (`webhead-technologies`) |

---

## Implemented Features

### 1. Streamlined Enterprise Homepage (`src/pages/Home.jsx`)
- **Enterprise Hub Hero:** Split-layout hero featuring a 2×4 capability grid (AI & Automation, Cloud & DevOps, Cyber Security, Enterprise Software, Education & Talent, Applied Research, Patent & Copyright, and Conferences & Events), live metrics, and trust bar.
- **Photo-First Services Showcase:** 8 core service tracks with portrait framing, ratings, capability tags, and smooth scroll targeting (`id="services"`).
- **Focused Conversion Flow:** Retains Hero, Services, Process, Testimonials, and CTA sections while preserving unrendered legacy components in the codebase per governance policy.

### 2. Flagship AI Research & Publications Portal (`src/pages/Research.jsx`)
- **Scholar-Centric Positioning (`ResearchHero.jsx`):** Highlights PhD & Master's thesis support, IEEE/Scopus/SCI publication readiness, and a Proven Track Record spotlight card.
- **Multi-Domain Deep Learning Catalog (`ResearchAreas.jsx`):** Covers LULC & Remote Sensing, Plant Disease & Agri-AI (Groundnut, Tomato, Apple & crops), Biomedical & Cross-Domain AI, Geoscience, Computer Vision, LLMs/RAG, and Cross-Domain R&D, paired with a benchmarked model stack strip (ViT/Swin, 3D U-Net, Diffusion, GNNs, Grad-CAM/SHAP).
- **4-Step Research Workflow (`Methodology.jsx`):** Structured progression from Literature Gap Analysis and Dataset/DL Design to Ablation Studies and Peer-Reviewed Manuscript Submission.
- **Publications & Research CTA (`Publications.jsx`, `ResearchCTA.jsx`):** Showcases applied tracks and direct consultation/abstract submission triggers.

### 3. Global Consultation Modal & Event Bus (`src/layout/Navbar.jsx`)
- Rendered at the root via React `createPortal(..., document.body)` to avoid z-index and overflow conflicts.
- Accessible from any component without page navigation by dispatching the global window event:
  ```js
  window.dispatchEvent(new Event("open-consultation"));
  ```
- Includes Escape-key dismissal, body scroll locking, form validation, loading states, and live integration with `POST /api/consultation`.

### 4. Multi-Page Suite & Global Layout (`src/App.jsx`, `src/layout/Layout.jsx`)
- Complete responsive pages for **Home**, **Solutions**, **Industries**, **Training**, **Research**, **About**, **Contact**, **Privacy Policy**, **Terms**, **Cookie Policy**, and **404 Not Found**.
- Floating responsive navigation bar with top announcement strip, mobile slide-over drawer, `ScrollRestoration`, and `ScrollToTop` utilities.

### 5. Verified Serverless Lead Capture (`api/`)
- **Contact Form (`POST /api/contact`):** Client-side validation, spam honeypot (`website`), HTML-escaped fields, and dual plain-text/HTML email delivery to `enquiry@webhead.co.in`.
- **Consultation Form (`POST /api/consultation`):** Server-side field validation, honeypot filtering, and SMTP delivery.
- **Newsletter Subscription (`POST /api/subscribe`):** Footer newsletter integration with instant UI feedback.

---

## Project Structure

```text
webhead-v2/
├── api/                         # Vercel Node.js serverless handlers
│   ├── contact.js               # Contact page enquiry endpoint
│   ├── consultation.js          # Global consultation modal endpoint
│   └── subscribe.js             # Footer newsletter subscription endpoint
├── public/                      # Static public assets
│   ├── faculty/                 # Faculty & advisor portraits
│   └── portraits/               # Service & hero portrait imagery
├── src/
│   ├── assets/images/           # Brand logo (webhead-logo.png) & bundled media
│   ├── components/
│   │   ├── about/               # About page sections
│   │   ├── common/              # Shared Container, PageHero, SectionHeading
│   │   ├── contact/             # ContactForm, ContactInfo, ContactHero, ContactCTA
│   │   ├── cta/                 # Homepage conversion CTA blocks
│   │   ├── footer/              # Footer, FooterColumn, Newsletter, FooterBottom
│   │   ├── hero/                # Hero, HeroContent, HeroStats, TrustBar
│   │   ├── industries/          # Industry cards, stats, technology stack
│   │   ├── research/            # Flagship AI Research & Publications components
│   │   ├── services/            # Services grid, ServiceCard, servicesData.js
│   │   ├── shared/              # Breadcrumb, FAQ, reusable widgets
│   │   ├── solutions/           # Solutions overview, grid, benefits, data
│   │   ├── testimonials/        # Client & academic testimonials
│   │   └── training/            # Webhead Academy hero, domains, delivery models
│   ├── layout/                  # Layout.jsx & Navbar.jsx (with Consultation Portal)
│   ├── pages/                   # Route-level page components (14 routes)
│   ├── sections/                # Retained modular section components
│   ├── App.jsx                  # Route definitions
│   ├── index.css                # Global Tailwind CSS v4 styles
│   └── main.jsx                 # React BrowserRouter entry point
├── index.html                   # HTML shell & metadata
├── package.json                 # Dependencies & scripts
├── vercel.json                  # SPA rewrite rules (excluding /api/*)
└── vite.config.js               # Vite & Tailwind plugin configuration
```

---

## Getting Started

### Prerequisites
- **Node.js** (LTS recommended) and **npm**
- **Git**

### Local Installation & Development

```bash
# 1. Clone the repository
git clone [https://github.com/ajazdataworks/webhead-v2.git](https://github.com/ajazdataworks/webhead-v2.git)
cd webhead-v2

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

The application will be available at `http://localhost:5173`.

### Linting & Production Build

```bash
# Run Oxlint checks
npm run lint

# Build production bundle into dist/
npm run build
```

---

## Environment Variables

Configure the following environment variables in **Vercel → Project Settings → Environment Variables** (and in a local `.env` file for local serverless testing). **Never commit `.env` files or SMTP credentials to source control.**

| Variable | Description |
| :--- | :--- |
| `SMTP_HOST` | Hostinger SMTP server hostname |
| `SMTP_PORT` | SMTP port (e.g., `465` or `587`) |
| `SMTP_SECURE` | TLS/SSL boolean (`true` for port 465) |
| `SMTP_USER` | Authenticated Hostinger sender email address |
| `SMTP_PASS` | Private SMTP password *(keep strictly confidential)* |
| `CONTACT_TO` | Destination inbox (`enquiry@webhead.co.in`) |

---

## Serverless API Reference

All serverless endpoints live under `/api/` and are automatically excluded from the SPA catch-all rewrite in `vercel.json` (`/((?!api/).*)` → `/index.html`).

| Endpoint | Method | Trigger Component | Key Behavior |
| :--- | :--- | :--- | :--- |
| `/api/contact` | `POST` | `src/components/contact/ContactForm.jsx` | Validates input, drops honeypot bots, HTML-escapes content, sends HTML + text email via Hostinger SMTP. |
| `/api/consultation` | `POST` | `src/layout/Navbar.jsx` (Portal Modal) | Validates required fields (`message` ≥ 10 chars), filters honeypot submissions, emails enquiry via Hostinger SMTP. |
| `/api/subscribe` | `POST` | `src/components/footer/Newsletter.jsx` | Validates email format and forwards subscription request to `CONTACT_TO`. |

---

## Deployment & DNS Configuration

### Automated GitHub → Vercel Pipeline
- **Production Branch:** `main` (pushes to `main` trigger production builds; feature branches generate preview deployments).
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Framework Preset:** `Vite`

### Domain & DNS Records (Hostinger → Vercel)
- **Apex Domain (`webhead.co.in`):** `A` record `@` → `216.198.79.1`
- **Email Continuity:** Existing Hostinger `MX`, `SPF`, `DKIM`, and `DMARC` records are preserved untouched so corporate mail remains uninterrupted.
- **Static Hosting Fallback:** If deploying `dist/` to Apache/Hostinger shared hosting instead of Vercel, include an `.htaccess` SPA rewrite rule to `index.html` and point `/api/*` requests to the hosted serverless backend.

---

## Engineering & Governance Standards

Contributors must follow these repository rules on every pull request:

1. **Inspect Before Editing:** Review existing component and API implementations before proposing modifications.
2. **Preserve Working Integrations:** Do not recreate working features or modify verified `/api/*` and SMTP configurations unnecessarily.
3. **Retain Unrendered Components:** Do not delete component files merely because they are currently unrendered in page layouts.
4. **Targeted Changes Only:** Prefer focused, minimal diffs over full-file rewrites; avoid introducing unnecessary pages or dependencies.
5. **Case-Sensitive Path Hygiene:** Keep all asset and component import paths exact for Linux/Vercel build compatibility.
6. **Verify Before Deploying:** Run `npm run lint` and `npm run build` locally before pushing to `main`.
7. **Strict Secret Hygiene:** Never expose passwords, API keys, or private environment variables in code, commits, or logs.

---

## Roadmap & Feature Plans

### Phase 1 — Performance & Core Web Vitals (In Progress)
- [ ] **Route-Level Code Splitting:** Refactor secondary routes in `src/App.jsx` to `React.lazy()` + `<Suspense>` to reduce the main JS bundle (~620 kB) below Vite's 500 kB chunk threshold.
- [ ] **Brand Logo Compression:** Resize and compress `src/assets/images/webhead-logo.png` while preserving PNG transparency.
- [ ] **Service Portrait Optimization:** Migrate `public/portraits/` assets to Vite-bundled imports with `decoding="async"` and smooth loaded-state transitions to eliminate scroll-pass decode flicker.

### Phase 2 — Feature Alignment & UX Polish (Next Up)
- [ ] **Consultation Modal Expansion:** Add *Patent & Copyright Support* and *Conferences, Workshops & Webinars* to the service `<select>` dropdown in `src/layout/Navbar.jsx`, alongside `minLength={10}` validation alignment.
- [ ] **Services & Solutions Mirroring:** Reflect Patent/Copyright and Conference/Workshop offerings across `src/components/services/` and `src/components/solutions/`.
- [ ] **SEO & Social Metadata:** Replace default Vite `<title>` in `index.html` with full Webhead Technologies title, meta description, and Open Graph tags.
- [ ] **Codebase Hygiene & Accessibility:** Clear remaining non-blocking `oxlint` unused-variable warnings, wire all remaining CTA/social links, standardize company metrics across pages, and clean up any legacy UTF-8 encoding artifacts.

### Phase 3 — Domain Verification & Future Expansion (Planned)
- [ ] **Final Domain Verification:** Complete Vercel DNS verification for `webhead.co.in` and `www.webhead.co.in`, followed by live production smoke tests on `/api/contact`, `/api/consultation`, and `/api/subscribe`.
- [ ] **Dedicated Expansion Pages:** Flesh out stub routes (`/careers`, `/clients`, `/healthcare-solutions`) as dedicated portals launch.
- [ ] **Research Portfolio Depth:** Add filterable publication tracks and downloadable research collaboration brochures.

---

## Maintenance & Recent Updates

- **Navbar Brand Presence:** Enlarged navbar emblem and paired wordmark (`Navbar.jsx`) for stronger visual identity across desktop and mobile viewports.
- **Home Hero Expansion:** Added **Patent & Copyright (IP Writing & Filing Support)** and **Conferences & Events (Workshops, Seminars & Webinars)** to the Enterprise Hub 2×4 grid (`Hero.jsx`, `HeroContent.jsx`) with verified production builds.
- **Flagship AI Research Overhaul:** Elevated the Research division (`ResearchHero.jsx`, `ResearchAreas.jsx`, `Methodology.jsx`, `Publications.jsx`, `ResearchCTA.jsx`) to spotlight PhD/Master's scholar support across all domains, adding **Plant Disease & Agri-AI** (Groundnut, Tomato, Apple & crops) alongside LULC, Geoscience, and Biomedical AI.
- **Vibrant Light-Theme Design System:** Unified Navbar, Hero, Services, Solutions, Training, Research, Contact, and Footer components under the cohesive light-theme palette (`#DFF2FF` / `#0369A1`, `#F26522` → `#EA580C`, `#C81E2B`).
- **Lint & Build Stability:** Cleared blocking syntax errors to reach `0` Oxlint errors and fast Vite production builds.

---

## Contact & Offices

- **Website:** [https://webhead.co.in](https://webhead.co.in)
- **General & Business Enquiries:** `info@webhead.co.in` | `enquiry@webhead.co.in`
- **India Offices:** Hyderabad & Srinagar (`+91 91035 54208`)
- **GCC / Qatar Contact:** `+974 5504 3779`
- **Repository:** [github.com/ajazdataworks/webhead-v2](https://github.com/ajazdataworks/webhead-v2)
