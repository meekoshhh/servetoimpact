// Used by the Cloudflare build only. Names the copies that scripts/cloudflare.mjs makes.
export default ({ src, width }) => `/_img${src.replace(/\.webp$/, `-${width}.webp`)}`;
