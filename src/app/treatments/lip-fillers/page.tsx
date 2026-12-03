import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { LIP_FILLER_FAQS, SITE_CONFIG } from '@/data/siteContent';
import FaqAccordion from '@/components/FaqAccordion';
import ScrollReveal from '@/components/ScrollReveal';
import SplitHoverText from '@/components/SplitHoverText';

export const metadata: Metadata = {
  title: 'Lip Fillers in Chelmsford | Stacey M Aesthetics',
  description:
    'Interested in lip shape, definition or volume? Find out what to expect and request a lip filler consultation with Stacey.',
  alternates: {
    canonical: '/treatments/lip-fillers/',
  },
  openGraph: {
    title: 'Lip Fillers in Chelmsford | Stacey M Aesthetics',
    description:
      'Interested in lip shape, definition or volume? Find out what to expect and request a lip filler consultation with Stacey.',
    url: '/treatments/lip-fillers/',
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

export default function LipFillersPage() {
  return (
    <>
      <section className="lac-subhero">
        <div className="lac-subhero__bg" aria-hidden="true">
          <img
            src="/images/clinic-suite-hallway.jpg"
            alt=""
            width={1291}
            height={726}
          />
        </div>
        <div className="lac-subhero__overlay" aria-hidden="true" />
        <div className="lac-subhero__content">
          <span className="lac-subhero__eyebrow">Treatments · Chelmsford</span>
          <h1 className="lac-subhero__title">Lip fillers in Chelmsford</h1>
          <p className="lac-subhero__lead">
            If you’re interested in adding definition, adjusting shape or exploring a little more volume, start with a consultation with Stacey.
          </p>
        </div>
      </section>

      <section className="lac-section lac-section--cream">
        <div className="lac-container">
          <div className="lac-split">
            <ScrollReveal direction="left" className="lac-split__content">
              <span className="lac-eyebrow">Personalised Assessment</span>
              <h2 className="lac-section-title lac-section-title--serif">
                What we can discuss
              </h2>
              <div className="lac-divider lac-divider--left">
                <span className="lac-divider__line" />
              </div>
              <p>
                We’ll talk about your natural lip shape, the change you have in mind and the look you’d feel comfortable with. Stacey will assess suitability and explain any options that may be appropriate for you.
              </p>
            </ScrollReveal>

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
          </div>
        </div>
      </section>

      <section className="lac-section lac-section--oat">
        <div className="lac-container">
          <div className="lac-split lac-split--reverse">
            <ScrollReveal direction="right" className="lac-split__content">
              <span className="lac-eyebrow">Your Appointment</span>
              <h2 className="lac-section-title lac-section-title--serif">
                What happens at the consultation?
              </h2>
              <div className="lac-divider lac-divider--left">
                <span className="lac-divider__line" />
              </div>
              <p>
                You’ll have time to ask about the treatment, its risks, possible side effects and aftercare. If treatment is suitable and you choose to go ahead, Stacey will explain the next steps and talk through consent with you.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="left" className="lac-split__media">
              <div className="lac-media-card lac-media-card--landscape">
                <img
                  src="/images/clinic-reception.jpg"
                  alt="Clinic reception interior in Chelmsford"
                  width={1600}
                  height={899}
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="lac-section lac-section--ivory">
        <div className="lac-container">
          <ScrollReveal direction="up">
            <div className="lac-section-header">
              <span className="lac-eyebrow">FAQs</span>
              <h2 className="lac-section-title">Lip filler FAQs</h2>
              <div className="lac-divider">
                <span className="lac-divider__line" />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delayMs={80}>
            <FaqAccordion items={LIP_FILLER_FAQS} idPrefix="lip-faq" />
          </ScrollReveal>
        </div>
      </section>

      <section className="lac-cta-banner">
        <ScrollReveal direction="up" className="lac-cta-banner__inner">
          <h2 className="lac-cta-banner__title">Interested in lip fillers?</h2>
          <div className="lac-divider">
            <span className="lac-divider__line" />
          </div>
          <p className="lac-cta-banner__body">
            Message us to ask a question or arrange a consultation in Chelmsford.
          </p>
          <Link href={SITE_CONFIG.headerCta.href} className="lac-btn lac-btn--primary">
            <SplitHoverText text={SITE_CONFIG.headerCta.label} />
          </Link>
        </ScrollReveal>
      </section>
    </>
  );
}

