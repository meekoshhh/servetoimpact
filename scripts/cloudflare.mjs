// Runs after the static export: adds to out/ what Next.js would otherwise do on a server.
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import sharp from 'sharp';
import config from '../next.config.mjs';
import loader from '../lib/imageLoader.js';

const widths = [...config.images.imageSizes, ...config.images.deviceSizes];
for (const file of readdirSync('public', { recursive: true }).filter((f) => /^(img|photos)\/.*\.webp$/.test(f))) {
  for (const width of widths) {
    const to = `out${loader({ src: `/${file}`, width })}`;
    mkdirSync(dirname(to), { recursive: true });
    await sharp(`public/${file}`).resize({ width, withoutEnlargement: true }).webp({ quality: 75 }).toFile(to);
  }
}

// worker.js counts a preview link's 48 hours from this.
writeFileSync('out/built-at.txt', new Date().toISOString());

const redirects = await config.redirects();
writeFileSync('out/_redirects', redirects.map((r) => `${r.source} ${r.destination} ${r.permanent ? 308 : 307}\n`).join(''));

const month = 'public, max-age=2592000, stale-while-revalidate=31536000';
writeFileSync('out/_headers', `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
/_next/static/*
  Cache-Control: public, max-age=31536000, immutable
${['img', 'photos', '_img'].map((folder) => `/${folder}/*\n  Cache-Control: ${month}\n`).join('')}`);

// Fail the build rather than publish a missing page or picture.
assert.ok(existsSync('out/404.html'), 'no 404 page');
const pages = readdirSync('out').filter((f) => f.endsWith('.html'));
const pictures = pages.flatMap((f) => readFileSync(`out/${f}`, 'utf8').match(/\/_img\/[\w./-]+\.webp/g) ?? []);
assert.ok(pictures.length > 60, 'pictures do not point at the resized copies');
assert.deepEqual([...new Set(pictures)].filter((p) => !existsSync(`out${p}`)), []);
console.log(`Cloudflare: ${pages.length} pages, ${redirects.length} redirects, ${new Set(pictures).size} picture copies in use`);
