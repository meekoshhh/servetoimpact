import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer as http } from 'node:http';
import { tmpdir } from 'node:os';
import { createServer } from 'vite';

test('the dev server shows the 404 page for a wrong address, and styles arrive before the page is drawn', async (t) => {
  const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, cacheDir: `${tmpdir()}/sti-test`, optimizeDeps: { noDiscovery: true }, logLevel: 'silent' });
  const server = http(vite.middlewares);
  await new Promise((r) => server.listen(0, r));
  t.after(async () => { server.closeAllConnections(); server.close(); await vite.close(); });
  const get = async (path) => { const r = await fetch(`http://localhost:${server.address().port}${path}`, { headers: { accept: 'text/html' } }); return { status: r.status, html: await r.text() }; };

  for (const path of ['/nothing-here', '/nothing/here', '/nothing.html']) {
    const { status, html } = await get(path);
    assert.equal(status, 404, path);
    assert.match(html, /<title>Page Not Found/, path);
  }
  for (const path of ['/', '/who-we-are', '/donate?x=1']) {
    const { status, html } = await get(path);
    assert.equal(status, 200, path);
    assert.doesNotMatch(html, /<title>Page Not Found/, path);
    assert.match(html.split('</head>')[0], /<link rel="stylesheet"/, path);
  }
});
