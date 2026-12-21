# GENTLEMAN ROSE

React + Vite website for a premium barbershop concept.

## Local development

```bash
npm ci
npm run dev
```

## Production build

```bash
npm run build
```

Vercel settings: Framework Preset `Vite`, Build Command `npm run build`, Output Directory `dist`. The included `vercel.json` keeps client-side routes resolving to the SPA entry point.

## Before publishing for a real business

Edit `src/data.ts` and replace all demo values in `CONFIG`: WhatsApp number, displayed phone, email, Instagram URL, street address, map coordinates, city and opening hours. The current contact details, map pin, staff names, prices and business claims are demonstration content and must be confirmed by the owner before public use.
