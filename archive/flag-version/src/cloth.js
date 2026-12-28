// A flag in the wind: a grid of points held together by distance limits, pushed by air.
// x runs from the pole to the free end, y runs up, z points at the viewer.
export const LEN = 5, TALL = 3, NX = 40, NY = 24;
const ROW = NX + 1, COUNT = ROW * (NY + 1), GAP = LEN / NX;
const PACE = 0.32; // below 1 the cloth moves like a bigger, heavier flag
const SUB = 5, DT = PACE / 60 / SUB, GRAVITY = 2.5;

export function createCloth() {
  const pos = new Float32Array(COUNT * 3), vel = new Float32Array(COUNT * 3), old = new Float32Array(COUNT * 3), force = new Float32Array(COUNT * 3);
  const nrm = new Float32Array(COUNT * 3), free = new Uint8Array(COUNT).fill(1);
  for (let j = 0, i = 0; j <= NY; j++) for (let k = 0; k <= NX; k++, i++) {
    pos.set([k * GAP, j * GAP, Math.sin(k * 0.25) * 0.02 * k * GAP], i * 3);
    if (k === 0 && j % 6 === 0) free[i] = 0; // clipped to the rope at five points
  }
  // pairs of points and how far apart they may be: weave, diagonals, then stiffness against sharp creases
  let a = [], b = [], rest = [], give = [];
  const tie = (k, j, dk, dj, soft) => {
    if (k + dk < 0 || k + dk > NX || j + dj > NY) return;
    a.push(j * ROW + k); b.push((j + dj) * ROW + k + dk); rest.push(Math.hypot(dk, dj) * GAP); give.push(soft / DT / DT);
  };
  for (let j = 0; j <= NY; j++) for (let k = 0; k <= NX; k++) {
    tie(k, j, 1, 0, 0); tie(k, j, 0, 1, 0);
    tie(k, j, 1, 1, 2e-6); tie(k, j, -1, 1, 2e-6);
    tie(k, j, 3, 0, 4e-5); tie(k, j, 0, 3, 4e-5);
  }
  a = Uint16Array.from(a); b = Uint16Array.from(b); rest = Float32Array.from(rest); give = Float32Array.from(give);
  let time = 0, drift = 0;

  function normals() {
    for (let j = 0, i = 0; j <= NY; j++) for (let k = 0; k <= NX; k++, i += 3) {
      const l = i - (k > 0) * 3, r = i + (k < NX) * 3, d = i - (j > 0) * ROW * 3, u = i + (j < NY) * ROW * 3;
      const ax = pos[r] - pos[l], ay = pos[r + 1] - pos[l + 1], az = pos[r + 2] - pos[l + 2];
      const bx = pos[u] - pos[d], by = pos[u + 1] - pos[d + 1], bz = pos[u + 2] - pos[d + 2];
      const x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, s = 1 / (Math.sqrt(x * x + y * y + z * z) || 1);
      nrm[i] = x * s; nrm[i + 1] = y * s; nrm[i + 2] = z * s;
    }
  }

  /** Move on by one frame. */
  function step() {
    normals();
    const gust = 7 + 1.3 * Math.sin(time * 0.5) + 0.8 * Math.sin(time * 1.27 + 2);
    time += DT * SUB;
    drift += gust * 0.45 * DT * SUB;
    for (let p = 0; p < COUNT * 3; p += 3) {
      const y = pos[p + 1], vx = vel[p], vy = vel[p + 1], vz = vel[p + 2], nx = nrm[p], ny = nrm[p + 1], nz = nrm[p + 2];
      // eddies carried downwind, so ripples start at the pole and travel to the free end
      const s = pos[p] - drift;
      const rx = gust - vx, ry = 0.8 * Math.sin(s * 1.1 + 2.1) + 0.35 - vy;
      const rz = 1.9 * Math.sin(s * 1.5 + y * 0.7) + 1.2 * Math.sin(s * 2.7 - y * 1.6 + 1.3) + 0.7 * Math.sin(time * 0.8 + y) - vz;
      const speed = Math.sqrt(rx * rx + ry * ry + rz * rz), push = 2.2 * speed * (rx * nx + ry * ny + rz * nz), drag = 0.2 * speed;
      force[p] = (push * nx + drag * rx) * DT;
      force[p + 1] = (push * ny + drag * ry - GRAVITY) * DT;
      force[p + 2] = (push * nz + drag * rz) * DT;
    }
    for (let n = 0; n < SUB; n++) {
      for (let i = 0, p = 0; i < COUNT; i++, p += 3) {
        if (!free[i]) continue;
        for (let c = p; c < p + 3; c++) { old[c] = pos[c]; pos[c] += (vel[c] + force[c]) * DT; }
      }
      for (let c = 0; c < a.length; c++) {
        const i = a[c] * 3, j = b[c] * 3, w = free[a[c]] + free[b[c]];
        if (!w) continue;
        const x = pos[j] - pos[i], y = pos[j + 1] - pos[i + 1], z = pos[j + 2] - pos[i + 2], d = Math.sqrt(x * x + y * y + z * z) || 1e-6;
        const m = (d - rest[c]) / (w + give[c]) / d, wi = m * free[a[c]], wj = m * free[b[c]];
        pos[i] += x * wi; pos[i + 1] += y * wi; pos[i + 2] += z * wi;
        pos[j] -= x * wj; pos[j + 1] -= y * wj; pos[j + 2] -= z * wj;
      }
      for (let i = 0; i < COUNT; i++) if (free[i]) for (let c = i * 3; c < i * 3 + 3; c++) vel[c] = (pos[c] - old[c]) / DT;
    }
  }
  return { pos, nrm, step, normals };
}
