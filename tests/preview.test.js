import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker.js';

const status = async (host, hoursOld) => {
  const ASSETS = { fetch: async (request) => !String(request.url ?? request).endsWith('/built-at.txt') ? new Response('site')
    : hoursOld === undefined ? new Response('no such file', { status: 404 }) : new Response(new Date(Date.now() - hoursOld * 3_600_000).toISOString()) };
  return (await worker.fetch(new Request(`https://${host}/`), { ASSETS })).status;
};

test('every preview link stops 48 hours after its build, and the main address never does', async () => {
  const preview = 'abc123-servetoimpact.example.workers.dev';
  assert.equal(await status(preview, 47), 200);
  assert.equal(await status(preview, 49), 410);
  assert.equal(await status(preview, undefined), 410);
  assert.equal(await status('servetoimpact.example.workers.dev', 49), 200);
});
