# Yash Ghodele — Portfolio

<div align="center">
  <img src="public/logo.svg" alt="Yash Ghodele | Portfolio" width="180" />
</div>

> **Engineering Meets Art.** A static-exported Next.js 16 portfolio showcasing full-stack web platforms, IoT telemetry, AI diagnostics, and large-scale technical & cultural event operations from Chhatrapati Sambhajinagar, Maharashtra.

[![Next.js 16](https://img.shields.io/badge/Next.js-16.2-black.svg)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2-149eca.svg)](https://react.dev/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS 3.4](https://img.shields.io/badge/Tailwind-3.4-cyan.svg)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## Flagship Systems & Work (`/work`)

- **The Creative Unit (TCU) — Agency Digital Platform** (`/work/the-creative-unit`): Next.js 16, React 19, Tailwind CSS v4, Motion, fail-safe n8n + WhatsApp lead pipeline, and OpenNext Cloudflare Workers deployment for [thecreativeunit.in](https://thecreativeunit.in/).
- **Piyush Wani — Scientific Editorial Portfolio** (`/work/piyush-wani`): Next.js 16, Tailwind CSS v4, Radix UI, and Framer Motion academic portfolio with statically prerendered research & internship routes.
- **Mixtape Club — Live Music & Culture Collective** (`/work/mixtape-club`): Next.js 16, Firebase RBAC Admin CMS, Cloudflare Turnstile, and Resend transactional passes deployed on Cloudflare Pages.
- **CampusCast — WhatsApp Digital Notice Board OS** (`/work/campuscast`): WhatsApp Cloud API / Twilio webhook campus signage OS synchronizing to Smart TV hallway kiosks in 1.25s mean E2E latency.
- **AuthoSec — Fintech Security & Dual QR Protocol** (`/work/authosec`): Next.js 15, Prisma ORM, Supabase PostgreSQL, AWS SNS OTP, AES-256 GCM, and Expo Mobile.
- **FuelShield, Sanjivani 1.0 & 2.0, Smart CRM, LocalMD, Ugam Campus**: Production IoT fuel telemetry, edge MobileNetV2 + Gemini 1.5 crop diagnostics, VBA/ADODB lead automation, local-first Markdown editor, and hardware education systems.

---

## Event & Community Leadership (`/events`)

- **InnoHack 2.0** (`/events/innohack-2`): National-level hackathon at **Vishwakarma Institute of Technology (VIT), Pune** (`30–31 July 2025`), organized by **BotBuddies Community** in association with **NexTech Minds**, **S2P Robotics Pvt. Ltd.**, **VIT Pune**, and **MLSC VIT Pune** (`250+` teams, `800+` innovators on Day 1, `1,000+` overall reported participants, top 20 paid internships, `₹25,000` 1st prize).
- **InnoHack 2025** (`/events/innohack`): Robotics, AI & Web Dev hackathon at **CSMSS College of Engineering, Chhatrapati Sambhajinagar** (`4–5 June 2025`, `50` teams, `200+` participants, internships worth `₹25,000`).
- **SPIC MACAY Virasat 2024** (`/events/spic-macay-virasat`): Hospitality & audience operations for classical bansuri maestro **Pt. Ronu Majumdar**, **Pt. Ajeet Pathak**, and **Pt. Kalpesh Sachla** across Chhatrapati Sambhajinagar and Sudamwadi (`14–15 February 2024`).

---

## Public Event Assets & Google Image Indexing

All event card and hero thumbnails are hosted as static public assets under `public/images/events/` (`images: { unoptimized: true }`), exposed via `<image:image>` entries in `app/sitemap.ts`, permitted explicitly for `Googlebot-Image` in `app/robots.ts`, and annotated with `ImageObject` + `Event` JSON-LD on `/events` and `/events/[slug]`:

| Event | Public Asset Path | Resolution | Canonical Route |
| :--- | :--- | :--- | :--- |
| **InnoHack 2.0** | `/images/events/innohack-2.jpg` | `3840 × 2160` | [`/events/innohack-2`](https://yash-ghodele.pages.dev/events/innohack-2) |
| **InnoHack 2025** | `/images/events/innohack.JPG` | `3840 × 2160` | [`/events/innohack`](https://yash-ghodele.pages.dev/events/innohack) |
| **SPIC MACAY Virasat 2024** | `/images/events/spic-macay.jpg` | `1200 × 630` | [`/events/spic-macay-virasat`](https://yash-ghodele.pages.dev/events/spic-macay-virasat) |

---

## Architecture & Repository Layout

```text
Portfolio
├── app/
│   ├── about/                # About page & chronological timeline
│   ├── blogs/                # Tile-grid blog hub & SSG articles (/blogs/[slug])
│   ├── events/               # Events & community leadership (/events/[slug])
│   ├── stack/                # Hardware & software stack showcase
│   ├── work/                 # Filterable projects hub & case studies (/work/[slug])
│   ├── layout.tsx            # Root metadata, Person / WebSite / ItemList JSON-LD
│   ├── page.tsx              # Home (Hero, BentoGateway, Contact)
│   ├── robots.ts             # Crawler rules including Googlebot-Image /images/
│   └── sitemap.ts            # Static XML sitemap with <image:image> annotations
├── components/
│   ├── blog-templates/       # Dedicated article components
│   ├── event-templates/      # Dedicated event recap components
│   ├── projects-templates/   # Dedicated project showcase components
│   ├── ui/                   # Reusable Radix / Tailwind UI primitives
│   ├── footer.tsx            # Site-wide footer navigation & links
│   └── navbar.tsx            # Floating navigation bar
├── functions/                # Cloudflare Pages Functions
├── lib/
│   ├── events.ts             # Static event entries & SEO image metadata
│   ├── fetch.ts              # Project, event & post data accessors
│   ├── journal.ts            # Blog post entries & content blocks
│   ├── projects.ts           # Static project entries
│   ├── types.ts              # Shared TypeScript interfaces
│   └── utils.ts              # SITE_URL, cn(), and parseHumanDate()
└── public/
    ├── images/               # Public project, blog, hero & event media assets
    ├── reports/              # Academic & technical PDF reports
    ├── _headers              # Cloudflare Pages security & cache headers
    └── _redirects            # 301 legacy route redirects (/journal -> /blogs, etc.)
```

---

## Local Development & Build

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start development server:**

   ```bash
   npm run dev
   ```

3. **Type-check & build static export (`out/`):**

   ```bash
   npx tsc --noEmit
   npm run build
   ```

---

## License

MIT License © 2026 [Yash Ghodele](https://github.com/yash-ghodele).
