# JK Electronics — Website

Official website for **JK Electronics**, an automotive lighting and sound shop at
473/D High Level Road, Nugegoda (in front of Wijerama DSI), Sri Lanka.

The site presents the shop's services and product catalogue, and makes it easy for
customers to get in touch — by WhatsApp, phone, email or Google Maps directions.

## Features

- **Home** — hero banner, highlights, accepted payment methods (card, Koko, Mintpay)
  and a list of specialised lighting services
- **Services** — headlight bulb replacement, LED/projector upgrades, DRL and custom
  headlight design, horn upgrades, fog lamp repair and spoiler/tail light repair
- **Products** — catalogue of 11 headlight and lighting products, each with its own
  detail page (features, gallery and per-model stock status)
- **About** and **Contact** — business details, opening hours and an embedded map
- Floating **WhatsApp** chat button on every page
- Responsive layout with scroll animations; page titles and descriptions set per page

## Tech stack

| Area | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4, shadcn/ui components |
| Animation | Framer Motion |
| Icons | lucide-react |
| Fonts | Oswald (headings), Inter (body) via Google Fonts |
| CI | GitHub Actions — lint and build on every push and pull request |

## Getting started

Requires **Node.js 22** and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

### Environment variables

Create a `.env` file in the project root (it is git-ignored). All values are optional —
the site falls back to built-in defaults when one is missing.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | The live address, e.g. `https://jkelectronics.lk`. **Production only.** Without it every page is marked `noindex` and the sitemap is empty |
| `NEXT_PUBLIC_WHATSAPP_URL` | WhatsApp chat link, e.g. `https://wa.me/94770383637` |
| `NEXT_PUBLIC_MAPS_DIRECTIONS_URL` | Google Maps directions link |
| `NEXT_PUBLIC_MAPS_EMBED_URL` | Google Maps embed (iframe `src`) URL |
| `NEXT_PUBLIC_FACEBOOK_URL` | Facebook page link |
| `NEXT_PUBLIC_TIKTOK_URL` | TikTok profile link |
| `NEXT_PUBLIC_YOUTUBE_URL` | YouTube channel link |

These are read at build time, so set them in your hosting provider's build settings too.

## Project structure

```
app/                  Routes (one folder per page)
  products/[slug]/    Product detail pages, generated from the product list
components/           Page sections and shared UI
  ui/                 shadcn/ui and small reusable components
data/site.ts          All site content: business details, hours, services, products
lib/utils.ts          Helper functions
public/images/        Logos, banners, service and product photos
.github/workflows/    CI pipeline
```

## Updating content

Almost all text lives in **`data/site.ts`**, so most updates don't need component changes.

- **Business details or opening hours** — edit `BUSINESS` or `OPENING_HOURS`. Search engines get the same values.
- **Add a product** — put its photos in `public/images/<Product Name>/`, then add an entry
  to `PRODUCTS` with a unique `slug`, `name`, `description`, `category`, `availability`,
  `image` and, optionally, `additionalImages`, `features` and `models`.
  Its page at `/products/<slug>` is generated automatically.
- **Change stock status** — set a model's `availability` to `In Stock`, `Limited`,
  `Pre-Order` or `Out of Stock`.

Use `.jpg`, `.png` or `.webp` for images. Browsers other than Safari can't display
iPhone `.heic` photos, so convert them first.

## Search engines and AI assistants

- Titles, descriptions, link previews and shop data (JSON-LD) come from **`lib/seo.ts`**.
- `/robots.txt` and `/sitemap.xml` are generated at build time (`app/robots.ts`, `app/sitemap.ts`).
- The build puts the current product list into the HTML, for crawlers that don't run JavaScript.
  Visitors still see the live list. Redeploy after adding products to refresh the HTML and sitemap.

## Deployment

The site is built as a **static export** (`output: "export"` in `next.config.ts`):
`npm run build` writes plain HTML, CSS and JS to `out/`.

It is set up for **Cloudflare Workers** (static assets) through `wrangler.jsonc`:

- **Staging:** `npm run deploy:staging`
- **Production (jkelectronics.lk):** `npm run deploy:production`, after the live API has products

Both build first, with the public values set in `scripts/build-for.mjs`, not `.env`.

The `out/` folder can also be uploaded to any other static host.

---

© JK Electronics, Nugegoda. All rights reserved.
