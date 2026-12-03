import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import SplitHoverText from '@/components/SplitHoverText';

export const metadata: Metadata = {
  title: 'Page not found | Stacey M Aesthetics',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="lac-section lac-section--cream" style={{ minHeight: '62vh', display: 'flex', alignItems: 'center' }}>
      <div className="lac-container">
        <div className="lac-section-header" style={{ marginBottom: 0 }}>
          <span className="lac-eyebrow">404</span>
          <h1 className="lac-section-title lac-section-title--serif" style={{ fontSize: 'clamp(34px, 4.5vw, 48px)' }}>
            Page not found
          </h1>
          <div className="lac-divider">
            <span className="lac-divider__line" />
          </div>
          <p style={{ marginBottom: '32px', fontSize: '17px' }}>
            This page may have moved. You can return home or explore Stacey’s treatments.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" className="lac-btn lac-btn--primary">
              <SplitHoverText text="Back to home" />
            </Link>
            <Link href="/treatments/" className="lac-btn lac-btn--outline-dark">
              <SplitHoverText text="Explore treatments" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

