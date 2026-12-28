import localFont from 'next/font/local';
import '@/styles/style.css';
import '@/styles/content.css';
import '@/styles/nav.css';

// Cut down from the full fonts to the letters, weights and widths this site uses (fonttools instancer + pyftsubset; open font licence).
// shortcut: Latin letters only, one heading weight (670) and width (82%); make new files if the site needs others.
const heading = localFont({ src: '../fonts/bricolage.woff2', weight: '670', variable: '--font-heading' });
const poster = localFont({ src: '../fonts/poster.woff2', weight: '800', variable: '--font-poster', preload: false });
const text = localFont({ src: '../fonts/figtree.woff2', weight: '500 600', variable: '--font-text' });

// Set before anything is drawn. With reduced motion the class is missing and every page is a plain stacked layout.
const motion = "if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('motion')";

export const icons = { icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/logo.svg', type: 'image/svg+xml' }], apple: '/apple-touch-icon.png' };

export default function Document({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${poster.variable} ${text.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: motion }} />
        {children}
      </body>
    </html>
  );
}
