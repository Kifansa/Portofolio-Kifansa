# Kifansa Naufal Fadhlurrohman — Portfolio Website

Personal portfolio website for **Kifansa Naufal Fadhlurrohman** (Data Analyst & AI/ML Engineer, Telkom University Surabaya), live at [www.kifansa.my.id](https://www.kifansa.my.id/).

## Tech Stack

- **Framework:** Astro (`output: "static"` SSG with React Islands)
- **UI & Styling:** React 19, Tailwind CSS v4, custom Obsidian Monochrome & Bounded Frosted Glass tokens
- **Animation:** Native CSS Scroll-Driven Parallax, View-aligned FLIP modal transitions, and repeatable `IntersectionObserver` scripts
- **Typography:** `Instrument Sans` (headings & tabular metrics), `IBM Plex Sans` (editorial copy), `IBM Plex Mono` (credential IDs)
- **Contact Form:** Web3Forms (`PUBLIC_WEB3FORMS_KEY`)
- **Deployment:** Vercel / Cloudflare Pages

## Sections Overview

- **Hero & About:** Availability status, headline KPIs (`3.86 / 4.00` GPA, `15` credentials, `2` journal papers), and scroll-highlighted thesis statement
- **Education:** Bachelor of Information Systems (`Telkom University Surabaya`), coursework breakdown, and `2x2` academic impact snapshot
- **Tools & Stack:** 17 production tools covering Python, SQL, BI suites (`Tableau Public`, `Microsoft Power BI`, `Google Looker Studio`), ML libraries, `SQLite`, `SAP ERP (SCM 500)`, and `React`
- **Featured Projects:** 4 interactive case studies (`SiberHarian` Cybersecurity RAG DSS, Indonesia Automotive & EV BI, Macro-Policy Sentiment NLP Pipeline, Retail Star Schema DW & Forecasting) with multi-slide previews and detail modals
- **Experience:** Filterable timeline across `9` work, teaching assistantship, research, and organizational roles
- **Certifications & Publications:** Paginated credential gallery (`15` verified BNSP, Google, and Komdigi Digitalent `.webp` scans) and `2` peer-reviewed national journal publications (`JSI` & `JPMI`)
- **Contact:** Direct communication channels (`Email`, `LinkedIn`, `GitHub`, `Instagram`) and a validated Web3Forms inquiry form

## Getting Started (Local Development)

### Prerequisites
- Node.js `>= 22.12.0`
- npm

### Install & Run
```bash
cd portfolio
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser.

### Build & Preview
```bash
npm run build
npm run preview
```

### Environment Variables (Contact Form)

Set `PUBLIC_WEB3FORMS_KEY` in `.env` locally (ignored by `.gitignore`) or inside your hosting provider's **Environment Variables** dashboard:

```env
PUBLIC_WEB3FORMS_KEY=your_web3forms_access_key
```

Restrict **Allowed Domains** in your Web3Forms dashboard to `www.kifansa.my.id`.

## Project Structure

```text
portfolio/
├── public/
│   ├── images/           # Profile cutout, campus logo, OG preview card, projects & certificates (.webp)
│   ├── robots.txt
│   ├── sitemap.xml
│   └── site.webmanifest
├── src/
│   ├── components/       # Astro sections & React islands (ThemeToggle.tsx, ContactForm.tsx)
│   ├── data/             # TypeScript datasets (skills, projects, experience, certifications, publications)
│   ├── layouts/          # SEO/JSON-LD Layout wrapper
│   ├── pages/            # index.astro & 404.astro
│   └── styles/           # Design tokens, frosted glass & reveal CSS
├── astro.config.mjs
└── package.json
```
