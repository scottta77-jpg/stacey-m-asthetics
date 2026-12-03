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
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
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
        url: '/images/og-preview.jpg',
        width: 1200,
        height: 630,
        alt: 'Stacey M Aesthetics in Chelmsford, Essex',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stacey M Aesthetics | Aesthetics in Chelmsford',
    description:
      'Meet Stacey-Marie Ellis in Chelmsford. Explore lip and facial fillers and request a personalised aesthetics consultation.',
    images: ['/images/og-preview.jpg'],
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
    image: `${SITE_CONFIG.siteUrl}/images/og-preview.jpg`,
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

