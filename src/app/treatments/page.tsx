import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/siteContent';
import TreatmentCards from '@/components/TreatmentCards';
import ScrollReveal from '@/components/ScrollReveal';
import SplitHoverText from '@/components/SplitHoverText';

export const metadata: Metadata = {
  title: 'Aesthetic Treatments in Chelmsford | Stacey M Aesthetics',
  description:
    'Explore lip fillers, facial fillers and consultations for lines and wrinkles with Stacey in Chelmsford.',
  alternates: {
    canonical: '/treatments/',
  },
  openGraph: {
    title: 'Aesthetic Treatments in Chelmsford | Stacey M Aesthetics',
    description:
      'Explore lip fillers, facial fillers and consultations for lines and wrinkles with Stacey in Chelmsford.',
    url: '/treatments/',
    images: [
      {
        url: '/assets/og-preview.png',
        width: 1200,
        height: 630,
        type: 'image/png',
      },
    ],
  },
};

export default function TreatmentsPage() {
  return (
    <>
      <section className="lac-subhero">
        <div className="lac-subhero__bg" aria-hidden="true">
          <img
            src="/images/clinic-treatment-room.jpg"
            alt=""
            width={1600}
            height={899}
          />
        </div>
        <div className="lac-subhero__overlay" aria-hidden="true" />
        <div className="lac-subhero__content">
          <span className="lac-subhero__eyebrow">Chelmsford, Essex</span>
          <h1 className="lac-subhero__title">Aesthetic treatments in Chelmsford</h1>
          <p className="lac-subhero__lead">
            Find out what you can discuss with Stacey. Every treatment starts with a consultation, giving you time to ask questions and decide what feels right for you.
          </p>
        </div>
      </section>

      <section className="lac-section lac-section--cream">
        <div className="lac-container">
          <TreatmentCards />
        </div>
      </section>

      <section className="lac-cta-banner">
        <ScrollReveal direction="up" className="lac-cta-banner__inner">
          <h2 className="lac-cta-banner__title">Unsure where to start?</h2>
          <div className="lac-divider">
            <span className="lac-divider__line" />
          </div>
          <p className="lac-cta-banner__body">
            Tell Stacey what you’re looking for. She’ll talk through your goals and help you understand the next steps.
          </p>
          <Link href={SITE_CONFIG.headerCta.href} className="lac-btn lac-btn--primary">
            <SplitHoverText text={SITE_CONFIG.headerCta.label} />
          </Link>
        </ScrollReveal>
      </section>
    </>
  );
}

