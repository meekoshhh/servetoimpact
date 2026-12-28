import Document, { icons } from '@/components/Document';
import { SITE } from '@/lib/site';

export const metadata = { metadataBase: new URL(SITE), icons };
export const viewport = { themeColor: '#e6e6e6' };

export default function Layout({ children }) {
  return <Document>{children}</Document>;
}
