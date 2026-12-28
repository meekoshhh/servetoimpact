import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { images } from './images.js';
import { SITE, schema } from './schema.js';

export const pages = readdirSync('.').filter((f) => f.endsWith('.html') && !f.endsWith('-check.html')); // *-check.html are test copies, never published
const part = (n) => readFileSync(`partials/${n}.html`, 'utf8');
const esc = (s) => s.replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;');

// What each page file says about itself. `updated` is the date its content last changed: change it when you edit the text.
function about(file) {
  const html = readFileSync(file, 'utf8'), slug = file.slice(0, -5).replace(/^index$/, ''), get = (re) => html.match(re)[1];
  return { slug, url: `${SITE}/${slug}`, title: get(/<title>(.*?)<\/title>/s), description: get(/name="description" content="(.*?)"/s), updated: get(/name="last-modified" content="(.*?)"/), html };
}

// Each word of the main heading rises into place with CSS alone, so the first screen never waits for a script.
const riseWords = (html) => html.replace(/<h1>(.*?)<\/h1>/s, (_, text) => { let i = 0; return `<h1>${text.replace(/[^\s<>]+(?![^<]*>)/g, (w) => `<span class="word"><span style="--i:${i++}">${w}</span></span>`)}</h1>`; });

// A wrong address gets the 404 page, as it does on Vercel. Runs after Vite has turned /donate into /donate.html.
const showLost = (root, page) => (server) => () => {
  server.middlewares.use(async (req, res, next) => {
    const { pathname } = new URL(req.url, SITE);
    if (!req.headers.accept?.includes('text/html') || (pathname.endsWith('.html') && existsSync(root + pathname))) return next();
    try {
      const html = await page(server);
      res.writeHead(404, { 'Content-Type': 'text/html' }).end(html);
    } catch (err) { next(err); }
  });
};

// Every page file holds only its own title, description and content. This adds the shared head, menu and footer.
export const shell = {
  name: 'shell',
  configureServer: showLost('.', (server) => server.transformIndexHtml('/404.html', readFileSync('404.html', 'utf8'))),
  configurePreviewServer: showLost('dist', () => readFileSync('dist/404.html', 'utf8')),
  transformIndexHtml: {
    order: 'pre',
    handler(html, { path }) {
      const page = about(path.replace(/^\//, '').replace(/^$/, 'index.html')), { slug, url, title, description, updated } = page, home = !slug, lost = slug === '404';
      const head = `
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${lost ? '<meta name="robots" content="noindex">' : `<meta name="robots" content="max-image-preview:large">
  <link rel="canonical" href="${url}">`}
  <link rel="preload" href="/src/fonts/bricolage.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/src/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/src/style.css">
  <link rel="stylesheet" href="/src/content.css">
  <link rel="stylesheet" href="/src/nav.css">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Serve to Impact">
  <meta property="og:locale" content="en_US">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${SITE}/share.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="${home ? '#141003' : '#e6e6e6'}">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/logo.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <script>if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.className = 'motion'</script>
  ${lost ? '' : `<script type="application/ld+json">${JSON.stringify(schema(page)).replace(/</g, '\\u003c')}</script>`}
  <script type="module" src="/src/${home ? 'main' : 'page'}.js"></script>
`;
      const top = part('header').replace('{skip}', home ? '#donate' : '#main').replace('{skipto}', home ? 'Skip to donate' : 'Skip to content').replace(/href="\/([\w-]+)"/g, (m, to) => (to === slug ? `${m} aria-current="page"` : m));
      const bottom = part('footer').replace('{updated}', `<time datetime="${updated}">${new Date(updated).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' })}</time>`);
      return images(riseWords(html).replace('<head>', '<head>' + head).replace(/<body[^>]*>/, (b) => b + '\n' + (home ? '' : '  <div id="veil" aria-hidden="true"></div>\n') + top).replace('</body>', bottom + '</body>'));
    },
  },
  generateBundle() {
    const all = pages.filter((p) => p !== '404.html').map(about), emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source });
    const photos = (html) => [...new Set([...html.matchAll(/<photo src="([\w-]+)"/g)].map((m) => m[1]))].map((p) => `<image:image><image:loc>${SITE}/photos/${p}.webp</image:loc></image:image>`).join('');
    emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${all.map((p) => `  <url><loc>${p.url}</loc><lastmod>${p.updated}</lastmod>${photos(p.html)}</url>`).join('\n')}\n</urlset>\n`);
    emit('robots.txt', `# Search engines and AI assistants are all welcome.\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
    // A plain summary for AI assistants: https://llmstxt.org
    const [org] = JSON.parse(readFileSync('partials/organization.json', 'utf8'));
    emit('llms.txt', `# ${org.name}\n\n> ${org.description}\n\n${org.legalName} is a registered 501(c)(3) nonprofit in the United States, tax ID ${org.taxID}. Contact: ${org.email}, ${org.telephone}.\n\n## Pages\n\n${all.map((p) => `- [${p.title.split(' | ')[0]}](${p.url}): ${p.description}`).join('\n')}\n\n## Reports\n\n- [${org.subjectOf.name}](${org.subjectOf.url})\n`);
  },
};
