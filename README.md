# EliteVerse Fashion Redesign

Premium React/Next.js redesign of `eliteversefashion.com` with a modern editorial UX while preserving the original product imagery.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- Zustand (cart persistence)
- React Hook Form + Zod

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm run start
```

## Deploy

### Vercel
1. Import this repository in Vercel
2. Framework preset: **Next.js**
3. Deploy

### Other Node hosts
- Run `npm run build`
- Start with `npm run start`

## Notes

- Checkout flow is intentionally mock-only (no real charge).
- Product images are reused from the original site and hosted under `public/images`.
