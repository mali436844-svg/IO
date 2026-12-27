# AliRaza.io — Executive Portfolio

Bilingual (English / Arabic RTL) executive portfolio for **Ali Raza**, showcasing YouTube Automation, WhatsApp Automation, Web Development, and Custom Web Apps.

## Features

- **Bilingual EN / AR (RTL)** toggle with auto-direction switching and Arabic typography (`IBM Plex Sans Arabic`).
- **Multi-Currency Pricing** (`USD`, `KWD`, `AED`, `SAR`) with automatic visitor region detection.
- **Interactive Live Demos** accessible via hash routes:
  - `#/demo/yt-automation` — YouTube Automation Studio
  - `#/demo/wa-automation` — WhatsApp Automation Hub
  - `#/demo/web-oud` — Dar Oud Kuwait (Bilingual RTL E-Commerce Store)
  - `#/demo/webapp-crm` — ClientPulse Executive Portal
- **Client Proof Cards** — Realistic WhatsApp & Instagram DM feedback showcases.
- **Direct WhatsApp Lead Flow** — Pre-filled inquiry builder with reference codes and local inquiry history.
- **Share Modal** — Native Web Share API with clipboard fallback.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 7** (`vite-plugin-singlefile`)
- **Tailwind CSS v4** + **Bootstrap Grid 5**
- **Framer Motion**
- **Lucide React** + **Bootstrap Icons**

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check with TypeScript
npm run typecheck

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Deployment Notes

- The project uses hash-based routing (`#/services`, `#/stories`, `#/pricing`, `#/contact`, `#/demo/...`), so it works on **GitHub Pages**, **Vercel**, **Netlify**, or any static host with zero server-side rewrite rules.
- `vite.config.ts` uses `base: "./"` so assets resolve properly even when deployed under a GitHub Pages repository subpath (`https://<user>.github.io/<repo>/`).
- **Optional SEO tip:** After deploying to your final domain, replace `./og-cover.jpg` in `index.html` (`og:image` and `twitter:image`) with your full `https://yourdomain.com/og-cover.jpg` URL for best link previews on LinkedIn and WhatsApp.

## Contact

- **Email:** alymr783@gmail.com
- **WhatsApp:** +92 349 1697043
