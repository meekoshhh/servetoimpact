import { existsSync } from 'node:fs';
import sharp from 'sharp';

const at = (dir, name, w) => `/${dir}/${name}${w ? `-${w}` : ''}.webp`;

// Smaller copies sit next to the original in public/ (name-400.webp). A missing one is made here, so adding a picture needs no extra step.
async function copies(dir, name, widths) {
  const original = `public${at(dir, name)}`, { width, height } = await sharp(original).metadata();
  const made = widths.filter((w) => w < width);
  await Promise.all(made.map((w) => existsSync(`public${at(dir, name, w)}`) || sharp(original).resize(w).webp({ quality: 76, alphaQuality: 85 }).toFile(`public${at(dir, name, w)}`)));
  return { width, height, srcset: [...made.map((w) => `${at(dir, name, w)} ${w}w`), `${at(dir, name)} ${width}w`].join(', ') };
}

async function swap(html, pattern, make) {
  const found = [...html.matchAll(pattern)], made = await Promise.all(found.map((m) => make(...m)));
  let i = 0;
  return html.replace(pattern, () => made[i++]);
}

const picture = async (name, sizes, rest = '') => {
  const dir = existsSync(`public/photos/${name}.webp`) ? 'photos' : 'img', { width, height, srcset } = await copies(dir, name, dir === 'photos' ? [400, 760] : [360]);
  return `<img src="${at(dir, name)}" srcset="${srcset}" sizes="${sizes}" width="${width}" height="${height}" loading="lazy"${rest}>`;
};

// <photo src="name" alt="...">            a real photo
// <poster src="name" word="AYITI">        a decorative card, with an optional word across it
// <pic src="name">                        a small picture inside a sentence
// <img src="/img/name.webp" ...>          a sculpture: gets smaller copies for smaller screens
export async function images(html) {
  // Sizes for sculptures are set for twice the pixel density at most: sharper than that is not visible, only slower.
  html = await swap(html, /<img( class="[\w ]+")? src="\/img\/([\w-]+)\.webp"([^>]*)>/g, async (tag, cls = '', name, rest) => {
    const { srcset } = await copies('img', name, [360, 640, 960]);
    const sizes = /ribbon/.test(name) ? '(max-width: 800px) 60vw, 32vw' : /room/.test(cls) ? 'max(100vw, 178vh)' : name === 'flag' ? 'max(100vw, 46rem)' : '(max-width: 800px) 60vw, 50vw';
    return `<img${cls} src="${at('img', name)}" srcset="${srcset}" sizes="${sizes}"${rest}>`;
  });
  html = await swap(html, /<photo src="([\w-]+)"([^>]*)>/g, (_, name, rest) => picture(name, '(max-width: 800px) 92vw, 56vw', rest));
  html = await swap(html, /<poster src="([\w-]+)"(?: word="([^"]+)")?( style="[^"]*")?>/g, async (_, name, word, style = '') =>
    `<div class="poster"${style}>${await picture(name, '(max-width: 800px) 135px, 17vw', ' alt=""')}${word ? `<b style="--n:${word.length}">${word}</b>` : ''}</div>`);
  return swap(html, /<pic src="([\w-]+)">/g, (_, name) => picture(name, '10vw', ' class="pic" alt=""'));
}
