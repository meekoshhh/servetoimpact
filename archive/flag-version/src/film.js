/** Which frame belongs to a scroll position from 0 to 1. */
export const frameAt = (progress, count) =>
  Math.max(0, Math.min(count - 1, Math.round(progress * (count - 1))));

/** Loading order: a coarse pass over the whole clip first, then the gaps. */
export function loadOrder(count) {
  const seen = new Set();
  for (const step of [16, 8, 4, 2, 1]) for (let i = 0; i < count; i += step) seen.add(i);
  return [...seen];
}

/** Closest loaded frame, so fast scrolling never shows a blank. */
export function nearest(frames, i) {
  for (let d = 0; d < frames.length; d++) {
    if (frames[i - d]) return frames[i - d];
    if (frames[i + d]) return frames[i + d];
  }
}

/** Plays public/film/<name>/0001.webp… on a canvas as `draw(progress)` is called. */
export function createFilm(canvas, name, count) {
  const frames = Array(count), ctx = canvas.getContext('2d');
  const queue = loadOrder(count);
  let last;
  const next = async () => {
    for (let i; (i = queue.shift()) !== undefined;) {
      const img = new Image();
      img.src = `${import.meta.env.BASE_URL}film/${name}/${String(i + 1).padStart(4, '0')}.webp`;
      await img.decode().then(() => { frames[i] = img; }, () => console.error('Missing film frame', img.src));
    }
  };
  for (let k = 0; k < 6; k++) next();

  return {
    draw(progress) {
      const img = nearest(frames, frameAt(progress, count));
      const w = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)), h = Math.round(canvas.clientHeight * Math.min(devicePixelRatio, 2));
      if (!img || (img === last && canvas.width === w && canvas.height === h)) return;
      last = img;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      const s = Math.max(w / img.width, h / img.height);
      ctx.drawImage(img, (w - img.width * s) / 2, (h - img.height * s) / 2, img.width * s, img.height * s);
    },
  };
}
