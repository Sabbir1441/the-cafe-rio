# The Cafe Rio — website

Next.js 15 + TypeScript + Tailwind CSS 4. Bangla at `/`, English at `/en/`.
Builds to a fully static site in `out/` — no server needed.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Pages

Home, Menu, Offers, Events, Book, About, FAQ, Contact, Privacy, plus a 404 page — each in Bangla (`/…`) and English (`/en/…`).

## Edit content

| What | File |
|---|---|
| Prices, branches, phones, offers, kids policy, WhatsApp number | `src/content/site.ts` |
| Buffet menu items | `src/content/menu.ts` |
| All page text (Bangla + English) | `src/content/dict.ts` |
| Photos | `public/images/` |

## Deploy

Upload the contents of `out/` to any static host (cPanel `public_html`, Netlify, Vercel, Cloudflare Pages).

## Not wired yet

- Booking form builds a summary and asks the guest to call the branch. To receive bookings
  automatically, connect it to a backend (e.g. Supabase, a form service, or WhatsApp — set
  `site.whatsapp` in `src/content/site.ts` once the number is confirmed).

## Photo credits

Hero photos in `public/images/hero/` are stock images from Unsplash (Unsplash License, free for commercial use),
used until the restaurant's own photo shoot is ready. Unsplash IDs: kacchi `1697155406055-2db32d47ca07`,
grill `1599487488170-d11ec9c172f0`, tandoori `1617692855027-33b14f061079`, buffet `1583338917496-7ea264c374ce`,
dessert `1593701461250-d7b22dfd3a77`. Replace the files with the same names to swap in real photos.
