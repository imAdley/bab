# Build a Bot — Vercel-ready homepage

A responsive Next.js homepage concept with a cinematic dark palette, neon-lime accents, scroll-reveal transitions, a mobile navigation menu, module cards, a dashboard mock-up and pricing presentation.

## Deploy to Vercel (recommended)

1. Extract this ZIP.
2. Create a new GitHub repository and upload the **contents** of this folder (so `package.json` is at the repository root).
3. In Vercel, choose **Add New → Project**, import that GitHub repository, and select **Deploy**.
4. Vercel should detect Next.js automatically. No environment variables are required for this homepage preview.

## Run locally

Requires Node.js 20.9 or newer. From this folder run:

```bash
npm install
npm run dev
```

Then open http://localhost:3000. To make a production build, run `npm run build`.

## Before using this as the live buildbots.net homepage

- The dashboard is a visual mock-up; it is not connected to a live bot or account system.
- The “Build your bot” and “Log in” calls to action currently jump to the final call-to-action section. Connect them to your real sign-in/onboarding flow before launch.
- Module, marketplace and pricing navigation currently scrolls to homepage sections; connect these to real product pages if required.
- Pricing figures are illustrative and should be checked against your actual plans and billing configuration.
- The annual toggle is a front-end demonstration only; it does not process payments.

## Project structure

- `app/page.tsx` — homepage and client-side interactions
- `app/layout.tsx` — document metadata and root layout
- `app/globals.css` — responsive design and animations
- `package.json` — dependencies and scripts
- `next.config.ts` / `tsconfig.json` — Next.js and TypeScript configuration
