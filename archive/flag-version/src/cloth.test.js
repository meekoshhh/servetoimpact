import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCloth, LEN, TALL, NX, NY } from './cloth.js';

test('a minute of wind: stays on the pole, keeps its size, keeps flying', () => {
  const { pos, step } = createCloth(), at = (k, j) => [...pos.slice((j * (NX + 1) + k) * 3, (j * (NX + 1) + k) * 3 + 3)];
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  for (let i = 0; i < 3600; i++) step();
  assert.ok(pos.every(Number.isFinite));
  assert.deepEqual(at(0, NY).map((v) => +v.toFixed(4)), [0, TALL, 0]);
  let along = 0;
  for (let k = 0; k < NX; k++) along += dist(at(k, 12), at(k + 1, 12));
  assert.ok(Math.abs(along - LEN) < LEN * 0.05, `length ${along}`);
  assert.ok(at(NX, 12)[0] > LEN * 0.65, `free end at ${at(NX, 12)}`);
});
