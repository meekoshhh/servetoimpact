// Every preview link works for 48 hours from its build, then stops. The main address (servetoimpact.<account>.workers.dev) never does.
const LIFE = 48 * 60 * 60 * 1000;

export default {
  async fetch(request, env) {
    if (!new URL(request.url).hostname.includes('-servetoimpact.')) return env.ASSETS.fetch(request);
    // scripts/cloudflare.mjs writes this. A missing or unreadable build time counts as expired.
    const built = await env.ASSETS.fetch(new URL('/built-at.txt', request.url));
    if (!(built.ok && Date.now() - Date.parse(await built.text()) < LIFE)) return new Response('This preview link has expired.', { status: 410, headers: { 'Cache-Control': 'no-store' } });
    const asset = await env.ASSETS.fetch(request), response = new Response(asset.body, asset);
    response.headers.set('X-Robots-Tag', 'noindex'); // keeps the preview out of search results
    return response;
  },
};
