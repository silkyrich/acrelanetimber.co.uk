# Deploying the prototype privately

## 1. Push this branch to GitHub
You're already on `claude/analyze-acrelanetimber-site-8saFm`. Push it (will happen automatically after this commit).

## 2. Connect to Cloudflare Pages
1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**
2. Pick this repo and the branch above
3. Build settings:
   - **Framework preset**: Astro
   - **Build command**: `pnpm build`
   - **Build output directory**: `dist`
   - **Root directory**: leave blank
   - **Node version**: 20+ (env var `NODE_VERSION=22`)
4. Deploy. You'll get a URL like `acrelane-prototype.pages.dev`.

## 3. Put Cloudflare Access in front (the "password")
1. Cloudflare dashboard → **Zero Trust** (create the free org if you haven't)
2. **Access → Applications → Add an application → Self-hosted**
3. Application name: `Acrelane prototype`
4. Application domain: your `*.pages.dev` hostname
5. Identity providers: enable **One-time PIN** (emails the visitor a 6-digit code)
6. Add a policy: **Allow** → emails matching your address and the owner's address
7. Save. Now visiting the site will demand an email PIN before any content loads.

After the pitch:
- Delete the Cloudflare Access application
- Delete the Cloudflare Pages project, or just keep it private

## Notes
- The site has `<meta name="robots" content="noindex">` and a deny-all `robots.txt` regardless.
- Don't forward the URL to anyone you don't want viewing the mock-up — Access only protects the page, not the link.
