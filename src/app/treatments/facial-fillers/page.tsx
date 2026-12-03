import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  FACIAL_FILLER_AREAS,
  FACIAL_FILLER_FAQS,
  SITE_CONFIG,
} from '@/data/siteContent';
import FaqAccordion from '@/components/FaqAccordion';
import ScrollReveal from '@/components/ScrollReveal';
import SplitHoverText from '@/components/SplitHoverText';

export const metadata: Metadata = {
  title: 'Facial Fillers in Chelmsford | Stacey M Aesthetics',
  description:
    'Explore facial filler consultations with Stacey, including options for chin and jawline definition and smile lines.',
  alternates: {
    canonical: '/treatments/facial-fillers/',
  },
  openGraph: {
    title: 'Facial Fillers in Chelmsford | Stacey M Aesthetics',
    description:
      'Explore facial filler consultations with Stacey, including options for chin and jawline definition and smile lines.',
    url: '/treatments/facial-fillers/',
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

export default function FacialFillersPage() {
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
          <span className="lac-subhero__eyebrow">Treatments · Chelmsford</span>
          <h1 className="lac-subhero__title">Facial fillers in Chelmsford</h1>
          <p className="lac-subhero__lead">
            Explore facial filler options with Stacey, with time to talk through what you’d like to change and what may suit your features.
          </p>
        </div>
      </section>

      <section className="lac-section lac-section--cream">
        <div className="lac-container">
          <ScrollReveal direction="up">
            <div className="lac-section-header">
              <span className="lac-eyebrow">Consultation Focus</span>
              <h2 className="lac-section-title">Areas we can discuss</h2>
              <div className="lac-divider">
                <span className="lac-divider__line" />
              </div>
            </div>
          </ScrollReveal>

          <div className="lac-areas-grid">
            {FACIAL_FILLER_AREAS.map((item, idx) => (
              <ScrollReveal
                key={item.area}
                direction={idx === 0 ? 'left' : 'right'}
                delayMs={idx * 90}
              >
                <article className="lac-area-card">
                  <h3 className="lac-area-card__title">{item.area}</h3>
                  <div className="lac-divider lac-divider--left">
                    <span className="lac-divider__line" />
                  </div>
                  <p>{item.copy}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="lac-section lac-section--oat">
        <div className="lac-container">
          <div className="lac-split">
            <ScrollReveal direction="left" className="lac-split__media">
              <div className="lac-media-card lac-media-card--landscape">
                <img
                  src="/images/clinic-suite-hallway.jpg"
                  alt="Sunlit clinic suite used for consultations in Chelmsford"
                  width={1291}
                  height={726}
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" className="lac-split__content">
              <span className="lac-eyebrow">Personalised Consultation</span>
              <h2 className="lac-section-title lac-section-title--serif">
                A plan tailored to you
              </h2>
              <div className="lac-divider lac-divider--left">
                <span className="lac-divider__line" />
              </div>
              <p>
                Stacey will discuss your goals, assess suitability and explain the options, risks and aftercare before you make a decision.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="lac-section lac-section--ivory">
        <div className="lac-container">
          <ScrollReveal direction="up">
            <div className="lac-section-header">
              <span className="lac-eyebrow">FAQs</span>
              <h2 className="lac-section-title">Facial filler FAQs</h2>
              <div className="lac-divider">
                <span className="lac-divider__line" />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delayMs={80}>
            <FaqAccordion items={FACIAL_FILLER_FAQS} idPrefix="facial-faq" />
          </ScrollReveal>
        </div>
      </section>

      <section className="lac-cta-banner">
        <ScrollReveal direction="up" className="lac-cta-banner__inner">
          <h2 className="lac-cta-banner__title">Ready to discuss your options?</h2>
          <div className="lac-divider">
            <span className="lac-divider__line" />
          </div>
          <p className="lac-cta-banner__body">
            Get in touch to talk through your goals and arrange a consultation in Chelmsford.
          </p>
          <Link href={SITE_CONFIG.headerCta.href} className="lac-btn lac-btn--primary">
            <SplitHoverText text={SITE_CONFIG.headerCta.label} />
          </Link>
        </ScrollReveal>
      </section>
    </>
  );
}

