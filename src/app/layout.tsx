import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter, JetBrains_Mono } from 'next/font/google';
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

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#250F0C',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://crema.coffee'),
  title: 'CREMA — The Art of Coffee | Haute Roastery & Sensory Atelier',
  description:
    'Experience how coffee is created, one scroll at a time. An extraordinary luxury journey through high-altitude terroirs, optical roasting curves, and 9.2-bar espresso extraction.',
  keywords: [
    'CREMA',
    'Specialty Coffee',
    'Artisanal Roastery',
    'Haute Gastronomy Coffee',
    'Espresso Extraction',
    'Single-Origin Terroirs',
    'Tiger Crema',
    'Sensory Atelier',
    'Nourhene Ben Othmen',
  ],
  authors: [{ name: 'Nourhene Ben Othmen' }],
  creator: 'Nourhene Ben Othmen',
  publisher: 'CREMA',
  alternates: {
    canonical: 'https://crema.coffee',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'CREMA — The Art of Coffee | Haute Roastery & Sensory Atelier',
    description:
      'Every morning deserves a masterpiece. Velvet on the lips, warmth in the soul. Experience how coffee is created, one scroll at a time.',
    url: 'https://crema.coffee',
    siteName: 'CREMA',
    images: [
      {
        url: '/images/scenes/hero-crema.jpg',
        width: 1200,
        height: 630,
        alt: 'CREMA — Velvety Golden Espresso Emulsion',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CREMA — The Art of Coffee',
    description:
      'Every morning deserves a masterpiece. Velvet on the lips, warmth in the soul. An extraordinary sensory coffee journey.',
    images: ['/images/scenes/hero-crema.jpg'],
    creator: '@crema_coffee',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/icon.svg',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://crema.coffee/#website',
      url: 'https://crema.coffee',
      name: 'CREMA',
      description: 'Haute Roastery & Sensory Atelier',
      inLanguage: 'en-US',
      publisher: {
        '@id': 'https://crema.coffee/#organization',
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://crema.coffee/#organization',
      name: 'CREMA',
      url: 'https://crema.coffee',
      logo: 'https://crema.coffee/images/scenes/hero-crema.jpg',
      founder: {
        '@type': 'Person',
        name: 'Nourhene Ben Othmen',
      },
    },
    {
      '@type': 'ItemList',
      name: 'The CREMA Coffee Archive',
      description: 'Twelve bespoke interpretations of coffee craftsmanship',
      numberOfItems: 12,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Espresso', description: 'The pure essence of 9.2-bar extraction' },
        { '@type': 'ListItem', position: 2, name: 'Double Espresso (Doppio)', description: 'Concentrated double shot with dense tiger crema' },
        { '@type': 'ListItem', position: 3, name: 'Americano', description: 'Double espresso married to spring water' },
        { '@type': 'ListItem', position: 4, name: 'Cappuccino', description: 'Classic equal third harmony of espresso and velvet microfoam' },
        { '@type': 'ListItem', position: 5, name: 'Caffè Latte', description: 'Silky stretched milk infused with delicate espresso' },
        { '@type': 'ListItem', position: 6, name: 'Flat White', description: 'Double ristretto with micro-textured whole milk' },
        { '@type': 'ListItem', position: 7, name: 'Caffè Macchiato', description: 'Espresso marked with a cloud of milk foam' },
        { '@type': 'ListItem', position: 8, name: 'Cortado', description: 'Equal parts 1:1 espresso and warm steamed milk' },
        { '@type': 'ListItem', position: 9, name: 'Caffè Mocha', description: 'Single-origin espresso layered with single-estate dark chocolate' },
        { '@type': 'ListItem', position: 10, name: 'Iced Caffè Latte', description: 'Cold-extracted espresso over crystal ice and milk' },
        { '@type': 'ListItem', position: 11, name: 'Slow-Drip Cold Brew', description: 'Twelve-hour slow botanical cold drip extraction' },
        { '@type': 'ListItem', position: 12, name: 'Affogato al Caffè', description: 'Hot espresso poured over artisanal vanilla bean gelato' },
      ],
    },
    {
      '@type': 'Product',
      name: 'CREMA Artisanal Coffee Curation',
      description: 'Single-origin specialty coffee roasted at 208.5°C and extracted at 9.2 bars',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.95',
        reviewCount: '3',
        bestRating: '5',
        worstRating: '1',
      },
      review: [
        {
          '@type': 'Review',
          author: { '@type': 'Person', name: 'Aurélien de Saint-Cyr' },
          reviewRating: { '@type': 'Rating', ratingValue: '5' },
          reviewBody:
            'CREMA is an uncompromising masterclass in liquid thermodynamics. The 9.2-bar tiger crema retains an emulsion so dense that volatile floral oils remain completely protected from oxidation.',
        },
        {
          '@type': 'Review',
          author: { '@type': 'Person', name: 'Hélène Rostand' },
          reviewRating: { '@type': 'Rating', ratingValue: '5' },
          reviewBody:
            'In twenty-five years of culinary evaluation across three continents, I have rarely witnessed coffee elevated to the level of haute joaillerie.',
        },
        {
          '@type': 'Review',
          author: { '@type': 'Person', name: 'Kenji Takahashi' },
          reviewRating: { '@type': 'Rating', ratingValue: '5' },
          reviewBody:
            'Arresting the drum roast at precisely 208.5°C preserves the crystalline terroir of high-altitude volcanic soils. Pure harmony of heat, pressure, and biological patience.',
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Synchronous Pre-Hydration Gate: Prevents flash/blank state on Ctrl+R / F5 reload */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];var isReload=(nav&&nav.type==='reload')||(window.performance&&window.performance.navigation&&window.performance.navigation.type===1);var seen=sessionStorage.getItem('crema_intro_seen')==='true';if(isReload||seen){document.documentElement.classList.add('intro-bypassed');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-espresso text-milk-foam antialiased selection:bg-golden-caramel selection:text-espresso">
        {/* Skip to Content for Keyboard and Assistive Technology (WCAG 2.4.1) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-golden-caramel focus:text-espresso focus:rounded-full focus:font-mono focus:text-xs focus:font-bold focus:shadow-2xl focus:outline-none"
        >
          Skip to content
        </a>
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
