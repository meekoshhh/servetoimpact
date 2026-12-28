import { SITE } from '@/lib/site';

// Search engines and AI assistants are all welcome.
export default () => ({ rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE}/sitemap.xml` });
