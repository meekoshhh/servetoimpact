import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { pages } from '../build/shell.js';
import { schema } from '../build/schema.js';

const root = new URL('../', import.meta.url), read = (p) => readFileSync(new URL(p, root), 'utf8'), has = (p) => existsSync(new URL(p, root));
const files = [...pages, 'partials/header.html', 'partials/footer.html'];

test('every picture the site names is in public/', () => {
  const names = files.flatMap((f) => [...read(f).matchAll(/["(](\/[\w/-]+\.(?:webp|svg|jpg))[")]/g)].map((m) => m[1]));
  names.push(...files.flatMap((f) => [...read(f).matchAll(/<(?:photo|pic) src="([\w-]+)"/g)].map((m) => `/photos/${m[1]}.webp`)));
  const posters = files.flatMap((f) => [...read(f).matchAll(/<poster src="([\w-]+)"/g)].map((m) => m[1]));
  assert.deepEqual(posters.filter((n) => !has(`public/photos/${n}.webp`) && !has(`public/img/${n}.webp`)), []);
  assert.ok(names.length > 60);
  assert.deepEqual(names.filter((n) => !has(`public${n}`)), []);
});

test('every link between pages leads somewhere', () => {
  const links = files.flatMap((f) => [...read(f).matchAll(/href="\/([\w-]*)(?:#[\w-]+)?"/g)].map((m) => m[1]));
  links.push(...JSON.parse(read('vercel.json')).redirects.filter((r) => r.destination.startsWith('/')).map((r) => r.destination.slice(1)));
  assert.deepEqual(links.filter((l) => !has(`${l || 'index'}.html`)), []);
});

test('each page has its own title and description, and one main heading', () => {
  const heads = pages.map((p) => { const h = read(p); return { p, title: h.match(/<title>(.*?)</)[1], text: h.match(/name="description" content="(.*?)"/)[1], h1: h.match(/<h1/g)?.length }; });
  assert.equal(new Set(heads.map((h) => h.title)).size, pages.length);
  assert.equal(new Set(heads.map((h) => h.text)).size, pages.length);
  assert.deepEqual(heads.filter((h) => h.h1 !== 1 || h.title.length > 62 || h.text.length > 170), []);
});

test('structured data is complete: every reference points at something, every question has an answer', () => {
  for (const p of pages.filter((f) => f !== '404.html')) {
    const html = read(p), slug = p.slice(0, -5).replace(/^index$/, ''), graph = schema({ slug, url: `https://servetoimpact.org/${slug}`, title: 'T', description: 'D', updated: '2026-01-01', html })['@graph'];
    const known = new Set(graph.map((n) => n['@id'])), refs = [...JSON.stringify(graph).matchAll(/\{"@id":"([^"]+)"\}/g)].map((m) => m[1]);
    assert.deepEqual(refs.filter((r) => !known.has(r)), [], p);
    const faq = graph.find((n) => n['@type'] === 'FAQPage')?.mainEntity ?? [];
    assert.equal(faq.length, html.match(/<summary>/g)?.length ?? 0, p);
    assert.ok(faq.every((q) => q.name && q.acceptedAnswer.text && !/[<>]/.test(q.acceptedAnswer.text)), p);
  }
});

test('every line stop is a point its path is drawn through', () => { // drawLine() measures up to that point
  for (const p of pages) for (const [section] of read(p).matchAll(/<section[^>]*class="steps.*?<\/section>/gs)) {
    const path = section.match(/class="draw"[^>]* d="([^"]+)"/)[1], stops = [...section.matchAll(/--x:(\d+);--y:(\d+)/g)];
    assert.ok(stops.length > 3);
    assert.deepEqual(stops.filter(([, x, y]) => !path.includes(`${x} ${y}`)).map((s) => s[0]), [], p);
  }
});
