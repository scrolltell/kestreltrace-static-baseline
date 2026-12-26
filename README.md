# KestrelTrace (Static Next.js Baseline · Concept Project)

Static **Next.js 16 + TypeScript** baseline (`Version A`) for the **KestrelTrace** concept project (`3m 27s` editing time in [ScrollTell](https://scrolltell.com), `1.05 MB` static export). Demonstrates clean component structure, dark/light theme tokens, and zero proprietary runtime.

> **Concept Project Disclosure:** KestrelTrace is a non-commercial concept project (OpenTelemetry-native LLM agent tracing) created to evaluate developer comprehension and showcase clean Next.js static export structure.
> - **Live Static Baseline (this repo):** [https://kestreltrace-static.scrolltell.com/](https://kestreltrace-static.scrolltell.com/)
> - **Live Animated Preview (GSAP Individual Mode):** [https://kestreltrace.scrolltell.com/](https://kestreltrace.scrolltell.com/) *(GSAP choreography is included in full project exports via [ScrollTell](https://scrolltell.com))*


---

## Verified Build Telemetry

| Metric | Recorded Value |
| :--- | :--- |
| **Custom 7-Section Editing Time** | `3 min 27 sec` (`207s`) via ScrollTell section schemas + asset upload |
| **Baseline Variant** | `Version A` static component baseline |
| **Framework & Language** | Next.js `16.5.3` (Turbopack) + TypeScript |
| **Production Build (`npm run build`)** | `760ms` compile + `3.1s` strict `tsc` typecheck (`0` errors) |
| **Static Output Size (`out/`)** | `1.05 MB` (prerendered static HTML, JS/CSS chunks, `.webp` & `.svg` assets) |

---

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Build static production output
npm run build

# 3. Serve the static out/ directory locally
npm run serve
```

---

## Project Structure

```text
└── kestreltrace-static-baseline
    ├── public/
    │   ├── assets/
    │   │   ├── 120075d5.svg
    │   │   ├── 21b8c3ec.svg
    │   │   ├── 5b11a7eb.webp
    │   │   ├── 68344725.webp
    │   │   ├── 72e356cc.svg
    │   │   ├── d3de6bd3.svg
    │   │   ├── e9546c45.svg
    │   │   ├── f70f66d0.webp
    │   │   ├── f7291cab.webp
    │   │   └── f968454d.svg
    │   └── favicon.svg
    ├── src/
    │   ├── app/
    │   │   ├── globals.css
    │   │   ├── layout.tsx
    │   │   └── page.tsx
    │   ├── components/
    │   │   ├── sections/
    │   │   │   ├── carddeck.tsx
    │   │   │   ├── ctabanner.tsx
    │   │   │   ├── featuresgrid.tsx
    │   │   │   ├── footerlinks.tsx
    │   │   │   ├── headernav.tsx
    │   │   │   ├── herocentered.tsx
    │   │   │   └── narrativesteps.tsx
    │   │   └── ui/
    │   │       ├── badge.tsx
    │   │       ├── button.tsx
    │   │       ├── card.tsx
    │   │       ├── collapsible.tsx
    │   │       └── navigation-menu.tsx
    │   └── lib/
    │       └── utils.ts
    ├── .gitignore
    ├── AGENTS.md
    ├── next-env.d.ts
    ├── next.config.ts
    ├── package-lock.json
    ├── package.json
    ├── postcss.config.mjs
    ├── README.md
    ├── tsconfig.json
    └── wrangler.jsonc
```

---

## Licensing, Ownership & Legal

* **Public Showcase Terms (`All Rights Reserved`):** Copyright (c) 2026 ScrollTell (Mostafa Yehia). Provided publicly for code-quality inspection and technical evaluation only. Redistribution, sublicensing, or resale as a standalone template, component library, or competing product is prohibited.
* **Customer Export Ownership:** Users who create and export projects through [ScrollTell](https://scrolltell.com) own 100% of their exported code with zero proprietary runtime or recurring subscription lock-in, subject to the [ScrollTell Terms of Service](https://scrolltell.com) (Section 5.3).
* **Third-Party Libraries (`Terms § 5.4`):** Built on standard open-source packages including **Next.js** & **React** (MIT), **Tailwind CSS** (MIT), **shadcn/ui** & **Radix UI** primitives (MIT), and **Lucide** icons (ISC). Full animated exports also include **GSAP** under GreenSock's Standard License.
* **Policies & Contact:** Governed by the [Terms of Service](https://scrolltell.com) and [Privacy Policy](https://scrolltell.com). Questions: `support@scrolltell.com`.
