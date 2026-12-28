// Checks the built site as visitors and search engines get it. Run `npm run build` first.
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';

const BASE = 'http://localhost:4873', SITE = 'https://servetoimpact.org';
const get = (path, options) => fetch(BASE + path, { headers: { accept: 'text/html' }, redirect: 'manual', ...options });
const all = (html, pattern) => [...html.matchAll(pattern)].map((m) => m[1]);
let server, pages;

before(async () => {
  server = spawn('node', ['node_modules/next/dist/bin/next', 'start', '-p', '4873'], { stdio: 'ignore' });
  for (let i = 0; i < 100; i++) { try { await get('/robots.txt'); break; } catch { await new Promise((r) => setTimeout(r, 100)); } }
  const slugs = all(await (await get('/sitemap.xml')).text(), /<loc>https:\/\/servetoimpact\.org\/?([^<]*)<\/loc>/g);
  pages = await Promise.all(slugs.map(async (slug) => { const r = await get(`/${slug}`); return { slug, status: r.status, html: await r.text() }; }));
});
after(() => server.kill());

test('every page opens, with its own title, description, address and one main heading', () => {
  assert.equal(pages.length, 11);
  const heads = pages.map(({ slug, status, html }) => ({ slug, status, h1: all(html, /(<h1)/g).length, title: all(html, /<title>(.*?)<\/title>/g)[0], text: all(html, /name="description" content="(.*?)"/g)[0], canonical: all(html, /rel="canonical" href="(.*?)"/g)[0] }));
  assert.deepEqual(heads.filter((h) => h.status !== 200 || h.h1 !== 1 || h.title.length > 62 || h.text.length > 170 || h.canonical.replace(/\/$/, '') !== `${SITE}/${h.slug}`.replace(/\/$/, '')), []);
  assert.equal(new Set(heads.map((h) => h.title)).size, 11);
  assert.equal(new Set(heads.map((h) => h.text)).size, 11);
});

test('every link and picture on the site leads somewhere', async () => {
  const links = new Set(pages.flatMap(({ html }) => all(html, /<a[^>]* href="(\/[^"]*)"/g)));
  const pictures = new Set(pages.flatMap(({ html }) => all(html, /<img[^>]* src="(\/[^"]*)"/g)).map((src) => decodeURIComponent(src.match(/url=([^&]+)/)?.[1] ?? src)));
  assert.ok(links.size > 10 && pictures.size > 60);
  const missing = (await Promise.all([...links, ...pictures].map(async (path) => [path, (await get(path)).status]))).filter(([, status]) => status !== 200);
  assert.deepEqual(missing, []);
  assert.deepEqual(pages.flatMap(({ html }) => html.match(/<img(?![^>]* alt=)[^>]*>/g) ?? []), []);
});

test('the donation form waits, lazily, inside a closed box until a donor opens it', () => {
  for (const slug of ['', 'donate']) {
    const { html } = pages.find((p) => p.slug === slug);
    assert.match(html, /<details class="form"><summary>.*?<\/summary><iframe[^>]* loading="lazy"/, slug);
  }
});

test('structured data is complete: every reference points at something, every question has an answer', () => {
  for (const { slug, html } of pages) {
    const graph = JSON.parse(all(html, /<script type="application\/ld\+json">(.*?)<\/script>/gs)[0])['@graph'];
    const known = new Set(graph.map((n) => n['@id'])), refs = all(JSON.stringify(graph), /\{"@id":"([^"]+)"\}/g);
    assert.deepEqual(refs.filter((r) => !known.has(r)), [], slug);
    const faq = graph.find((n) => n['@type'] === 'FAQPage')?.mainEntity ?? [];
    assert.equal(faq.length, all(html, /(<details(?! class="form"))/g).length, slug);
    assert.ok(faq.every((q) => q.name && q.acceptedAnswer.text.length > 10 && !/[<>]|\[object/.test(q.acceptedAnswer.text)), slug);
  }
});

test('a wrong address shows the 404 page, and search engines are told to skip it', async () => {
  for (const path of ['/nothing-here', '/nothing/here', '/donate/nothing']) {
    const r = await get(path), html = await r.text();
    assert.equal(r.status, 404, path);
    assert.match(html, /<title>Page Not Found/, path);
    assert.match(html, /name="robots" content="noindex/, path);
  }
});

test('old addresses still lead to the right page, and to the reports', async () => {
  const to = async (path) => { const r = await get(path); return [r.status, r.headers.get('location')]; };
  assert.deepEqual(await to('/who-we-are1'), [308, '/who-we-are']);
  assert.deepEqual(await to('/community-projects-/next-gen-project'), [308, '/next-gen-projects']);
  assert.deepEqual(await to('/s/2024-Annual-Report.pdf'), [307, 'https://static1.squarespace.com/static/5e5f16c3b148f7068c62e88e/t/69235d58815efb4af0dc6b80/1763925336431/2024%2BAnnual%2BReport.pdf']);
});

test('every line stop is a point its path is drawn through', () => { // drawLine() measures up to that point
  for (const file of ['app/page.jsx', 'app/who-we-are/page.jsx']) {
    const code = readFileSync(file, 'utf8'), path = all(code, /className="draw"[^>]* d="([^"]+)"/g)[0], stops = [...code.matchAll(/'--x': (\d+), '--y': (\d+)/g)];
    assert.ok(stops.length > 3);
    assert.deepEqual(stops.filter(([, x, y]) => !path.includes(`${x} ${y}`)).map((s) => s[0]), [], file);
  }
});

test('every page folder is in the sitemap', () => {
  const folders = readdirSync('app', { withFileTypes: true }).filter((d) => d.isDirectory() && readdirSync(`app/${d.name}`).includes('page.jsx')).map((d) => d.name);
  assert.deepEqual(folders.sort(), pages.map((p) => p.slug).filter(Boolean).sort());
});
