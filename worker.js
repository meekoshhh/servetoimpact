// Preview links only: they stop working at EXPIRES_AT. The main address (servetoimpact.<account>.workers.dev) never does.
export default {
  async fetch(request, env) {
    if (!new URL(request.url).hostname.includes('-servetoimpact.')) return env.ASSETS.fetch(request);
    // A missing or unreadable date counts as expired.
    if (!(Date.now() < Date.parse(env.EXPIRES_AT))) return new Response('This preview link has expired.', { status: 410, headers: { 'Cache-Control': 'no-store' } });
    const asset = await env.ASSETS.fetch(request), response = new Response(asset.body, asset);
    response.headers.set('X-Robots-Tag', 'noindex'); // keeps the preview out of search results
    return response;
  },
};
