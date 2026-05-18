# acrelanetimber.co.uk — Prototype Redesign

**This is a private, unsolicited pitch prototype for Acrelane Timber Ltd (47-55 Acre Lane, London SW2 5TN).** It is not affiliated with the company.

The goal is to show what their existing nopCommerce shop could look and feel like after a UX / theme refresh, while keeping the underlying nopCommerce + Intact iQ ERP integration in place.

## Stack
- **Astro 5** + **Tailwind CSS**, fully static.
- A small Node scraper (`scraper/scrape.mjs`) pulls a representative slice of the live catalogue (categories, product names, images) so the prototype reflects their real product range.
- Deployed to **Cloudflare Pages** with **Cloudflare Access** in front for private demo access.

## Local dev

```bash
pnpm install
pnpm dev      # http://localhost:4321
```

Re-scrape (downloads a fresh sample of products + images):

```bash
pnpm scrape
```

## Build & deploy

```bash
pnpm build    # writes ./dist
```

Cloudflare Pages: connect this repo, build command `pnpm build`, output directory `dist`.
Then add a **Zero Trust → Access** application over the Pages hostname and limit by email.

## Notes
- All product images, names and the logo are © Acrelane Timber Ltd and/or their suppliers
  (VELUX, manufacturer photography). They are used here solely for a private mock-up
  shown to the rights holder. The site MUST NOT be made public.
- `robots.txt` disallows everything and every page has `<meta name="robots" content="noindex">`.
