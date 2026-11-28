# Muscle Maker Gym: demo website

A one-page site for Muscle Maker Gym (La-60/1, Progoti Soroni, Middle Badda, Dhaka), built with Next.js 15, Tailwind CSS 4, Motion and Lenis. Frontend only: no backend, no database. Contact actions open WhatsApp, the phone dialer or Google Maps.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy (Vercel)

Import the repository on vercel.com and set **Root Directory** to `muscle-maker-gym`. No environment variables are needed.

## Edit content

- Business details, services and gallery: `src/content/gym.ts`
- Photos and logo: `public/gym/` (cropped from the gym's Google Maps listing)

## Sections

Preloader → pinned hero (headline, a stack of real gym photo cards that deal in one by one, giant chapter word, chapter pill bar) → highlight cards → lime marquee → about → programs accordion → marquee → the floor → lime call-to-action band → join form (WhatsApp) → sideways-sliding columns (programs, numbers, visit, map) → first 12 weeks → FAQ → footer.

Panels from the about section onward are sticky with rounded tops, so each one slides up over the last.

## Hero versions

- `/` uses the photo card stack (`src/components/PhotoStack.tsx`).
- `/phone` is the backup version with the animated member-app phone (`src/components/Phone.tsx`). To make it the main page, change `hero="stack"` to `hero="phone"` in `src/app/page.tsx`.
