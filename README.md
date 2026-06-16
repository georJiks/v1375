# Vysota 1375 Website

Premium single-page website for the Vysota 1375 hospitality complex in Dargavs, North Ossetia.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS 4
- Bilingual RU / EN

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Structure

- `src/app/page.tsx` — single-page homepage
- `src/components/` — section components (Hero, BookingBar, Accommodation, etc.)
- `src/lib/translations.ts` — RU/EN content
- `src/lib/images.ts` — image and video URLs (replace with client assets)

## Booking Integration

The sticky booking bar and modal are UI-ready. Connect your PMS (Travelline, Bnovo, etc.) by replacing the placeholder logic in `BookingModal.tsx`.

## Content

Replace placeholder images in `src/lib/images.ts` with professional photography and hero video. Update contact details and copy in `src/lib/translations.ts`.
