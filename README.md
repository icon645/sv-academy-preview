# S.V. Academy — Nagpur

Premium forest-green financial market education website built with Next.js 16, TypeScript, Tailwind CSS, Framer Motion and PostgreSQL (Drizzle ORM).

## Running the site

```bash
npm install
npx drizzle-kit push   # creates the `enquiries` table
npm run build
npm run start
```

The enquiry endpoint is `POST /api/enquiry`. Health check: `GET /api/health`.

## Replacing the placeholder logo with the original artwork

The uploaded reference logo was not present in the project filesystem, so `public/logo.svg` is a **placeholder shield monogram**, not a redesign. To use the official logo without changing any component:

1. Add the original file at `public/logo.svg` (preferred), or replace it with `logo.png`/`logo.webp` and update the `src` in `src/components/logo.tsx` and `metadata.icons` in `src/app/layout.tsx`.
2. Keep the original proportions; the header, footer, loader, mobile navigation and favicon all read from the same source.

## Verifying business information

Edit `src/lib/site.ts` and/or set these environment variables:

- `NEXT_PUBLIC_SITE_URL` — production domain used for canonical URLs, sitemap and schema
- `NEXT_PUBLIC_ACADEMY_PHONE`
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — digits with country code; activates WhatsApp deep links
- `NEXT_PUBLIC_ACADEMY_EMAIL`
- `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_FACEBOOK_URL`, `NEXT_PUBLIC_YOUTUBE_URL`, `NEXT_PUBLIC_LINKEDIN_URL`

The supplied address and 9:00 AM – 9:00 PM hours are displayed with a verification notice. Confirm both before publishing and set `address.verified` / `hours.verified` in `src/lib/site.ts` when confirmed.

## Content accuracy

- No phone, WhatsApp, email or social URLs are invented.
- No testimonials, ratings, profits, experience, awards or qualifications are fabricated.
- Gallery frames and the founder portrait are labelled placeholders. Replace gallery entries in `src/data/gallery.ts` with verified image paths and replace `src/components/site-loader.tsx` → `FounderPortrait` with a verified photograph.
- Fees, duration, batches, certifications and availability are intentionally unpublished until verified.
- Founder biography/qualification/achievement sections are editable in `src/data/founder.ts`.

## Preview

The production preview is generated through the platform's `build_and_start` tool. Open the returned preview URL in a new browser tab to test every page and interaction.