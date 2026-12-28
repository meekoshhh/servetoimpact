import { existsSync, readFileSync } from 'node:fs';
import { SITE, pages, urlOf } from '@/lib/site';

const photosOn = ({ slug }) => [...new Set([...readFileSync(`app/${slug && `${slug}/`}page.jsx`, 'utf8').matchAll(/<Picture src="([\w-]+)"/g)].map((m) => m[1]))].filter((name) => existsSync(`public/photos/${name}.webp`));

export const dynamic = 'force-static'; // needed by the Cloudflare build

export default () => pages.map((page) => ({ url: urlOf(page), lastModified: page.updated, images: photosOn(page).map((name) => `${SITE}/photos/${name}.webp`) }));
