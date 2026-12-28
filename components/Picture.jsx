import { existsSync } from 'node:fs';
import { getImageProps } from 'next/image';
import sharp from 'sharp';

// How wide a picture is drawn. Sculptures are set for twice the pixel density at most: sharper than that is not visible, only slower.
const sizesOf = (src, className, folder) =>
  folder === 'photos' ? '(max-width: 800px) 92vw, 56vw'
  : className === 'room' ? 'max(100vw, 178vh)'
  : src === 'flag' ? 'max(100vw, 46rem)'
  : src === 'ribbon' ? '(max-width: 800px) 60vw, 32vw'
  : src.startsWith('nav/') ? '(max-width: 800px) 45vw, 22vw'
  : '(max-width: 800px) 60vw, 50vw';

// A picture by its file name in public/photos or public/img. Next.js makes the smaller copies; the size is read from the file.
// getImageProps gives a plain <img>, so pictures cost no script in the browser.
export default async function Picture({ src, alt = '', className, sizes, first = false, style }) {
  const folder = existsSync(`public/photos/${src}.webp`) ? 'photos' : 'img', { width, height } = await sharp(`public/${folder}/${src}.webp`).metadata();
  const { props: { style: _, decoding, ...props } } = getImageProps({ src: `/${folder}/${src}.webp`, alt, width, height, sizes: sizes ?? sizesOf(src, className, folder), ...(first && { loading: 'eager', fetchPriority: 'high' }) });
  return <img {...props} className={className} style={style} />;
}
