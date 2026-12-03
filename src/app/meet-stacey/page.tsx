import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/siteContent';
import ScrollReveal from '@/components/ScrollReveal';
import SplitHoverText from '@/components/SplitHoverText';

export const metadata: Metadata = {
  title: 'Meet Stacey-Marie Ellis | Stacey M Aesthetics',
  description:
    'Meet the Chelmsford practitioner behind Stacey M Aesthetics and learn about her approach to personalised consultations.',
  alternates: {
    canonical: '/meet-stacey/',
  },
  openGraph: {
    title: 'Meet Stacey-Marie Ellis | Stacey M Aesthetics',
    description:
      'Meet the Chelmsford practitioner behind Stacey M Aesthetics and learn about her approach to personalised consultations.',
    url: '/meet-stacey/',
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

export default function MeetStaceyPage() {
  return (
    <>
      {/* Practitioner Header & Bio (Mirrors reference post-1222 Our Team layout) */}
      <section className="lac-section lac-section--cream" style={{ paddingBottom: '36px' }}>
        <div className="lac-container">
          <ScrollReveal direction="up">
            <div className="lac-section-header" style={{ marginBottom: '20px' }}>
              <span className="lac-eyebrow">Chelmsford, Essex</span>
              <h1 className="lac-section-title lac-section-title--serif" style={{ fontSize: 'clamp(34px, 4.4vw, 48px)' }}>
                Meet Stacey
              </h1>
              <div className="lac-divider">
                <span className="lac-divider__line" />
              </div>
            </div>
          </ScrollReveal>

          <div className="lac-split" style={{ marginTop: '24px' }}>
            <ScrollReveal direction="left" className="lac-split__media">
              <div className="lac-media-card lac-media-card--portrait">
                <img
                  src="/images/about-stacey.jpg"
                  alt="Stacey-Marie Ellis, aesthetics practitioner"
                  width={1122}
                  height={1402}
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" className="lac-split__content">
              <p style={{ fontSize: '17.5px', marginBottom: '28px', color: 'var(--text-heading)' }}>
                I’m Stacey-Marie Ellis, the practitioner behind Stacey M Aesthetics. I started the business to help clients feel comfortable exploring aesthetics and to give them time to ask questions before deciding what’s right for them.
              </p>

              <h2 className="lac-section-title lac-section-title--serif" style={{ fontSize: '28px' }}>
                My approach
              </h2>
              <div className="lac-divider lac-divider--left">
                <span className="lac-divider__line" />
              </div>
              <p>
                I’m drawn to subtle, balanced results. I start every treatment journey with a consultation so I can listen to what you’re hoping for, understand what matters to you and talk through the options that may suit you.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="lac-section lac-section--oat">
        <div className="lac-container">
          <div className="lac-split lac-split--reverse">
            <ScrollReveal direction="right" className="lac-split__media">
              <div className="lac-media-card lac-media-card--landscape">
                <img
                  src="/images/clinic-treatment-room.jpg"
                  alt="Treatment room used by Stacey M Aesthetics"
                  width={1600}
                  height={899}
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" className="lac-split__content">
              <span className="lac-eyebrow">By Appointment</span>
              <h2 className="lac-section-title lac-section-title--serif">
                Visiting the clinic
              </h2>
              <div className="lac-divider lac-divider--left">
                <span className="lac-divider__line" />
              </div>
              <p style={{ marginBottom: '28px' }}>
                I see clients by appointment in Chelmsford. If it’s your first time or you’re unsure where to start, send me a message and we can talk it through.
              </p>
              <Link href={SITE_CONFIG.headerCta.href} className="lac-btn lac-btn--primary">
                <SplitHoverText text={SITE_CONFIG.headerCta.label} />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

