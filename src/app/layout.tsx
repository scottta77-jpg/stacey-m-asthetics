import type { Metadata } from 'next';
import { Playfair_Display, Poppins, Montserrat } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import FloatingActions from '@/components/FloatingActions';
import { SITE_CONFIG } from '@/data/siteContent';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: 'Stacey M Aesthetics | Aesthetics in Chelmsford',
  description:
    'Meet Stacey-Marie Ellis in Chelmsford. Explore lip and facial fillers and request a personalised aesthetics consultation.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: SITE_CONFIG.brandName,
    title: 'Stacey M Aesthetics | Aesthetics in Chelmsford',
    description:
      'Meet Stacey-Marie Ellis in Chelmsford. Explore lip and facial fillers and request a personalised aesthetics consultation.',
    url: '/',
    images: [
      {
        url: '/assets/og-preview.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'Stacey M Aesthetics website preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stacey M Aesthetics | Aesthetics in Chelmsford',
    description:
      'Meet Stacey-Marie Ellis in Chelmsford. Explore lip and facial fillers and request a personalised aesthetics consultation.',
    images: ['/assets/og-preview.png'],
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    name: SITE_CONFIG.brandName,
    description:
      'Personalised aesthetics and consultations with Stacey-Marie Ellis in Chelmsford.',
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/images/logo-dark.svg`,
    image: `${SITE_CONFIG.siteUrl}/assets/og-preview.png`,
    areaServed: {
      '@type': 'City',
      name: 'Chelmsford',
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: 'Essex',
      },
    },
    sameAs: [SITE_CONFIG.directMessageUrl],
  };

  return (
    <html
      lang="en-GB"
      className={`${playfair.variable} ${poppins.variable} ${montserrat.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <PageTransition />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}

