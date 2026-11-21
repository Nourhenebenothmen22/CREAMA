import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/common/CustomCursor';
import FilmGrain from '@/components/common/FilmGrain';
import SmoothScrollProvider from '@/components/common/SmoothScrollProvider';
import AssetProtectionProvider from '@/components/common/AssetProtectionProvider';
import CinematicIntro from '@/components/common/CinematicIntro';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-playfair',
  display: 'swap',
  preload: false,
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#250F0C',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'CREMA — The Art of Coffee | Cinematic Coffee Experience',
  description:
    'Experience how coffee is created, one scroll at a time. An extraordinary luxury journey through high-altitude terroirs, roasting curves, and 9-bar espresso extraction.',
  keywords: [
    'Coffee',
    'Espresso',
    'Crema',
    'Artisanal Coffee',
    'Specialty Coffee',
    'Cappuccino',
    'Latte Art',
    'Coffee Experience',
  ],
  authors: [{ name: 'Nourhene Ben Othmen' }],
  creator: 'Nourhene Ben Othmen',
  publisher: 'CREMA',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${inter.variable}`}
    >
      <body className="font-sans bg-espresso text-milk-foam antialiased selection:bg-golden-caramel selection:text-espresso">
        <SmoothScrollProvider>
          <AssetProtectionProvider>
            <CinematicIntro />
            <FilmGrain />
            <CustomCursor />
            <Navbar />
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </AssetProtectionProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
