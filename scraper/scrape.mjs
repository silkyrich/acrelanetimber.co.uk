#!/usr/bin/env node
// Scrape a representative slice of acrelanetimber.co.uk for the prototype.
// Pulls top-level categories from the homepage and a sample of products per category.

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const BASE = 'https://acrelanetimber.co.uk';

const IMG_DIR_CAT = path.join(ROOT, 'public/images/categories');
const IMG_DIR_PROD = path.join(ROOT, 'public/images/products');
const IMG_DIR_BRAND = path.join(ROOT, 'public/images/brand');
const DATA_DIR = path.join(ROOT, 'src/data');

const UA = 'Mozilla/5.0 (compatible; PrototypePitchBot/0.1; visual mockup for the site owner)';

async function get(url) {
  const r = await fetch(url, { headers: { 'user-agent': UA } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return await r.text();
}

async function getBinary(url, dest) {
  const r = await fetch(url, { headers: { 'user-agent': UA } });
  if (!r.ok) { console.warn('skip', url, r.status); return null; }
  const buf = Buffer.from(await r.arrayBuffer());
  await fs.writeFile(dest, buf);
  return path.basename(dest);
}

function slug(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Extract homepage top-level categories
function parseHomeCategories(html) {
  const out = [];
  const re = /<div class="category-item">[\s\S]*?<a href="([^"]+)" title="Show products in category ([^"]+)">[\s\S]*?<img[^>]+src="([^"]+)"/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    out.push({ url: m[1], name: m[2], image: m[3] });
  }
  return out;
}

// Extract products from a category listing page
function parseCategoryProducts(html) {
  const out = [];
  const re = /<div class="product-item"[^>]*>[\s\S]*?<img class="picture-img" src="([^"]+)"[\s\S]*?<h2 class="product-title[^"]*">\s*<a href="([^"]+)"[^>]*>([^<]+)<\/a>[\s\S]*?(?:<span class="price actual-price">([^<]*)<\/span>)?[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    out.push({
      url: m[2].trim(),
      name: m[3].replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim(),
      image: m[1].trim(),
      price: (m[4] || '').replace(/&pound;/g, '£').trim(),
    });
  }
  return out;
}

async function main() {
  await fs.mkdir(IMG_DIR_CAT, { recursive: true });
  await fs.mkdir(IMG_DIR_PROD, { recursive: true });
  await fs.mkdir(IMG_DIR_BRAND, { recursive: true });
  await fs.mkdir(DATA_DIR, { recursive: true });

  console.log('Fetching homepage...');
  const home = await get(BASE);

  // Pull logo
  const logoMatch = home.match(/<img[^>]+alt="Acrelane Timber"[^>]+src="([^"]+)"/i)
                || home.match(/logo[^"']*\.(?:png|jpe?g|svg)/i);
  if (logoMatch && logoMatch[1]) {
    const url = logoMatch[1].startsWith('http') ? logoMatch[1] : BASE + logoMatch[1];
    await getBinary(url, path.join(IMG_DIR_BRAND, 'logo' + path.extname(url).split('?')[0]));
    console.log('logo:', url);
  } else {
    // fallback: header-logo
    const re = /<div class="header-logo">[\s\S]*?<img[^>]+src="([^"]+)"/i;
    const m = re.exec(home);
    if (m) {
      const url = m[1].startsWith('http') ? m[1] : BASE + m[1];
      const ext = path.extname(url).split('?')[0] || '.png';
      await getBinary(url, path.join(IMG_DIR_BRAND, 'logo' + ext));
      console.log('logo (fallback):', url);
    }
  }

  const categories = parseHomeCategories(home);
  console.log('Categories found:', categories.length);

  // Download category images, pick a subset of 12 main categories
  const wanted = categories.slice(0, 16);
  for (const c of wanted) {
    const ext = path.extname(c.image).split('?')[0] || '.jpeg';
    const fname = slug(c.name) + ext;
    await getBinary(c.image, path.join(IMG_DIR_CAT, fname));
    c.localImage = '/images/categories/' + fname;
    c.slug = slug(c.name);
  }

  // For each chosen category, fetch its page and grab up to 6 products
  const fullCats = [];
  for (const c of wanted) {
    const catUrl = BASE + c.url;
    console.log('Category:', c.name, '->', catUrl);
    let products = [];
    try {
      const html = await get(catUrl);
      products = parseCategoryProducts(html).slice(0, 8);
    } catch (e) {
      console.warn('  failed to fetch category', e.message);
    }
    for (const p of products) {
      const ext = path.extname(p.image).split('?')[0] || '.jpeg';
      const pslug = slug(p.name).slice(0, 60);
      const fname = c.slug + '__' + pslug + ext;
      try {
        await getBinary(p.image, path.join(IMG_DIR_PROD, fname));
        p.localImage = '/images/products/' + fname;
        p.slug = pslug;
        p.category = c.slug;
      } catch (e) { /* skip */ }
    }
    fullCats.push({
      slug: c.slug,
      name: c.name,
      image: c.localImage,
      url: c.url,
      products: products.filter(p => p.localImage),
    });
  }

  const payload = {
    scrapedAt: new Date().toISOString(),
    source: BASE,
    categories: fullCats,
  };
  await fs.writeFile(path.join(DATA_DIR, 'catalogue.json'), JSON.stringify(payload, null, 2));
  console.log('Wrote', path.join(DATA_DIR, 'catalogue.json'));
  console.log('Total categories:', fullCats.length, 'Total products:', fullCats.reduce((n,c)=>n+c.products.length,0));
}

main().catch(e => { console.error(e); process.exit(1); });
