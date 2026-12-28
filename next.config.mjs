const config = {
  poweredByHeader: false,
  experimental: { globalNotFound: true }, // keeps the 404 page out of every other page's download
  images: { deviceSizes: [640, 960, 1536], imageSizes: [256, 384], minimumCacheTTL: 31536000 },
  headers: async () => [
    { source: '/:folder(img|photos)/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=31536000' }] },
    { source: '/:path*', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }] },
  ],
  // Addresses from the old website, and its two annual reports, which are still stored there. (%2B is a plus sign, which Next.js cannot take as it is.)
  redirects: async () => [
      { source: '/home', destination: '/', permanent: true },
      { source: '/home-1', destination: '/', permanent: true },
      { source: '/who-we-are1', destination: '/who-we-are', permanent: true },
      { source: '/our-belief11', destination: '/beliefs', permanent: true },
      { source: '/our-strategy1', destination: '/strategy', permanent: true },
      { source: '/our-mision11', destination: '/mission', permanent: true },
      { source: '/covid-19-handwashing-site1', destination: '/covid-19-response', permanent: true },
      { source: '/get-involved1', destination: '/get-involved', permanent: true },
      { source: '/next-gen-project', destination: '/next-gen-projects', permanent: true },
      { source: '/sponsorship-program', destination: '/sponsorship', permanent: true },
      { source: '/our-community-projects', destination: '/community-projects', permanent: true },
      { source: '/roof-in-mirebalais', destination: '/community-projects', permanent: true },
      { source: '/community-projects-', destination: '/community-projects', permanent: true },
      { source: '/community-projects-/next-gen-project', destination: '/next-gen-projects', permanent: true },
      { source: '/community-projects-/sponsorship-program', destination: '/sponsorship', permanent: true },
      { source: '/community-projects-/our-community-projects', destination: '/community-projects', permanent: true },
      { source: '/s/2024-Annual-Report.pdf', destination: 'https://static1.squarespace.com/static/5e5f16c3b148f7068c62e88e/t/69235d58815efb4af0dc6b80/1763925336431/2024%2BAnnual%2BReport.pdf', permanent: false },
      { source: '/s/Annual_Report_2021.pdf', destination: 'https://static1.squarespace.com/static/5e5f16c3b148f7068c62e88e/t/61fe51ef4685ed55fc2c80a6/1644057102789/Annual_Report_2021.pdf', permanent: false },
  ],
};

// Cloudflare gets plain files (`npm run build:cf`). No server there, so scripts/cloudflare.mjs makes the picture copies, redirects and headers.
const { headers, redirects, ...shared } = config;
export default process.env.STATIC_EXPORT
  ? { ...shared, output: 'export', images: { ...shared.images, loader: 'custom', loaderFile: './lib/imageLoader.js' } }
  : config;
