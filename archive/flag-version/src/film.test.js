import test from 'node:test';
import assert from 'node:assert/strict';
import { frameAt, loadOrder, nearest } from './film.js';

test('scroll position maps onto the clip and never runs past it', () => {
  assert.deepEqual([-1, 0, 0.5, 1, 2].map((p) => frameAt(p, 101)), [0, 0, 50, 100, 100]);
});
test('every frame is loaded once, coarse pass first', () => {
  const o = loadOrder(40);
  assert.deepEqual(o.slice(0, 3), [0, 16, 32]);
  assert.deepEqual([...o].sort((a, b) => a - b), Array.from({ length: 40 }, (_, i) => i));
});
test('a gap shows the closest loaded frame', () => {
  assert.equal(nearest([, 'b', , , , 'f'], 4), 'f');
  assert.equal(nearest([, 'b', , , , 'f'], 0), 'b');
  assert.equal(nearest([, , ,], 1), undefined);
});
