import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker.js';

const ASSETS = { fetch: async () => new Response('site') };
const status = async (host, EXPIRES_AT) => (await worker.fetch(new Request(`https://${host}/`), { ASSETS, EXPIRES_AT })).status;

test('a preview link stops at its expiry date, and the main address never does', async () => {
  const preview = 'abc123-servetoimpact.example.workers.dev', past = '2000-01-01T00:00:00Z';
  assert.equal(await status(preview, new Date(Date.now() + 60_000).toISOString()), 200);
  assert.equal(await status(preview, past), 410);
  assert.equal(await status(preview, undefined), 410);
  assert.equal(await status('servetoimpact.example.workers.dev', past), 200);
});
