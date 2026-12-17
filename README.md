# DECODE SHOPPING — Luxury Gift Boutique & Curated Decor

> **Every Gift Has a Story.**  
> A bespoke luxury gift boutique web application crafted with React, TypeScript, Tailwind CSS, Framer Motion, and an atmospheric champagne-gold Canvas sparkle engine.

---

## Visual Identity & Features

- **Cinematic Hero Atmosphere**: Ken Burns animated pink gift box photography layered with an adaptive, `requestAnimationFrame` Canvas champagne-gold sparkle system (`IntersectionObserver`-paused when offscreen and responsive to `prefers-reduced-motion`).
- **Editorial Brand Palette**: Blush Pink (`#F4C7D3`), Soft Rose (`#E8AEBB`), Champagne Gold (`#D6B46A`), Muted Rose Gold (`#C98D83`), Warm Ivory (`#FFF8F0`), Cream (`#F8EFE5`), Deep Burgundy (`#682F43`), and Soft Brown (`#795B52`).
- **14 Curated Gift & Decor Collections**: Search, occasion filtering, sorting, multi-image quick-view modal, related products, configurable price labels (`siteConfig.pricing.showPrice`), and direct WhatsApp enquiries.
- **Interactive Custom Gift Builder**: Step-by-step bespoke gift configurator with React Hook Form validation, a live visual keepsake summary, and formatted WhatsApp message generation.
- **Dedicated Occasions, Masonry Gallery & Reels, About, and Contact Pages**.
- **Centralized WhatsApp & Business Configuration**: Manage WhatsApp number, email, address, Instagram handle, and pricing visibility in `src/config/siteConfig.ts` or via `.env` (`VITE_*` variables).

---

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4**
- **Framer Motion**
- **React Router DOM**
- **React Hook Form**
- **Lucide React**

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Configuration

Copy `.env.example` to `.env` (never commit `.env`) or update defaults in `src/config/siteConfig.ts`:

- `VITE_WHATSAPP_NUMBER` — Country code + digits (e.g., `9198XXXXXXXX`)
- `VITE_DISPLAY_PHONE` — Formatted phone number displayed on site
- `VITE_CONTACT_EMAIL` — Contact email address
- `VITE_STUDIO_ADDRESS` — Physical studio or boutique address
- `VITE_GOOGLE_MAPS_URL` / `VITE_GOOGLE_MAPS_EMBED_URL` — Location links
- `VITE_INSTAGRAM_HANDLE` / `VITE_INSTAGRAM_URL` — Official Instagram profile

---

## Manual Vercel Deployment Guide

1. Open [https://vercel.com/](https://vercel.com/) and sign in with GitHub.
2. Click **Add New Project**.
3. Import your `Decode_Shopping` GitHub repository.
4. Verify Framework Preset is **Vite**.
5. Verify Build Command is `npm run build` and Output Directory is `dist` (`vercel.json` already configures SPA route rewrites).
6. Add any `VITE_*` environment variables if desired.
7. Click **Deploy** manually.
8. Inspect build & runtime logs in the Vercel **Deployments** tab; future commits pushed to your GitHub `main` branch will automatically trigger redeploys.
