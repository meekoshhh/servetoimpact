import { SITE } from '@/lib/site';

// Search engines and AI assistants are all welcome.
export const dynamic = 'force-static'; // needed by the Cloudflare build

export default () => ({ rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE}/sitemap.xml` });
