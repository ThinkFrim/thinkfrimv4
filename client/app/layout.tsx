import type { Metadata, Viewport } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';
import './motion.css';

const description =
  'ThinkFrim is an independent digital agency in Beirut designing brand identities, websites and digital products.';
export const metadata: Metadata = {
  title: { default: 'ThinkFrim — Independent Digital Agency', template: '%s | ThinkFrim' },
  description,
  icons: {
    icon: [
      { url: '/brand/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' },
    ],
    apple: '/brand/apple-touch-icon.png',
  },
  openGraph: {
    siteName: 'ThinkFrim',
    description,
    images: [{ url: '/brand/social.png', width: 1200, height: 630, alt: 'ThinkFrim' }],
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL
        : 'https://thinkfrim-studio.merescarf128.chatgpt.site'),
  ),
};
export const viewport: Viewport = { themeColor: '#090909', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
