// Turns a video into scroll frames:  npm run frames -- <video.mp4> <journey|play> [frames=150]
// shortcut: needs macOS (uses its video decoder), switch to ffmpeg to run this elsewhere.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const [video, section, count = '150'] = process.argv.slice(2);
if (!video || !['journey', 'play'].includes(section) || !(+count > 1)) {
  console.error('Usage: npm run frames -- <video.mp4> <journey|play> [frames=150]');
  process.exit(1);
}
const tmp = mkdtempSync(join(tmpdir(), 'frames-'));
const out = join(import.meta.dirname, '../public/film', section);
try {
  execFileSync('swift', [join(import.meta.dirname, 'frames.swift'), video, tmp, count], { stdio: ['ignore', 'inherit', 'inherit'] });
  const files = readdirSync(tmp);
  if (files.length !== +count) throw new Error(`Expected ${count} frames, got ${files.length}`);
  rmSync(out, { recursive: true, force: true }); // only ever holds frames made by this script
  mkdirSync(out, { recursive: true });
  const sizes = await Promise.all(files.map((f) =>
    sharp(join(tmp, f)).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 72 }).toFile(join(out, f.replace('.jpg', '.webp')))));
  const main = join(import.meta.dirname, '../src/main.js');
  writeFileSync(main, readFileSync(main, 'utf8').replace(new RegExp(`(const FRAMES = .*\\b${section}: )\\d+`), `$1${count}`));
  console.log(`${count} frames, ${(sizes.reduce((s, i) => s + i.size, 0) / 1e6).toFixed(1)} MB, now playing in "${section}"`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
