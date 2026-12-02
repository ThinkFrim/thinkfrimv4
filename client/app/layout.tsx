import type { Metadata, Viewport } from 'next';
import { Montserrat, Outfit, Playfair_Display, Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-poppins', display: 'swap' });
const outfit = Outfit({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-outfit', display: 'swap' });
const montserrat = Montserrat({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-montserrat', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-playfair', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'ThinkFrim — Digital Agency', template: '%s | ThinkFrim' },
  description: 'ThinkFrim designs and builds professional websites, brands and digital products. (Demo site with placeholder content.)',
  icons: { icon: '/favicon.ico' },
};

export const viewport: Viewport = { themeColor: '#0E0D17', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={`${poppins.variable} ${outfit.variable} ${montserrat.variable} ${playfair.variable}`}>
      <body className='font-poppins'>
        <a href='#main' className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-sun focus:px-4 focus:py-2 focus:text-ink'>
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
