import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  HOME_FAQS,
  HOME_STEPS,
  HOME_TRUST_STRIP,
  SITE_CONFIG,
} from '@/data/siteContent';
import TreatmentCards from '@/components/TreatmentCards';
import FaqAccordion from '@/components/FaqAccordion';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'Stacey M Aesthetics | Aesthetics in Chelmsford',
  description:
    'Meet Stacey-Marie Ellis in Chelmsford. Explore lip and facial fillers and request a personalised aesthetics consultation.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Stacey M Aesthetics | Aesthetics in Chelmsford',
    description:
      'Meet Stacey-Marie Ellis in Chelmsford. Explore lip and facial fillers and request a personalised aesthetics consultation.',
    url: '/',
    images: ['/images/og-preview.jpg'],
  },
};

export default function HomePage() {
  return (
    <>
      {/* 1. Static Editorial Hero Flow (Replaces four-slide hero with single practitioner portrait & 2 actions) */}
      <section className="lac-hero">
        <div className="lac-hero__bg" aria-hidden="true">
          <img
            src="/images/clinic-treatment-room.jpg"
            alt=""
            width={1600}
            height={899}
          />
        </div>
        <div className="lac-hero__overlay" aria-hidden="true" />

        <div className="lac-hero__inner">
          <div>
            <span className="lac-hero__eyebrow">Chelmsford, Essex</span>
            <h1 className="lac-hero__title">Personalised aesthetics in Chelmsford</h1>
            <p className="lac-hero__body">
              Meet Stacey-Marie Ellis, the practitioner behind Stacey M Aesthetics. Explore lip and facial fillers and talk through your options in a relaxed, personalised consultation.
            </p>
            <div className="lac-hero__actions">
              <Link href={SITE_CONFIG.headerCta.href} className="lac-btn lac-btn--gold">
                {SITE_CONFIG.headerCta.label}
              </Link>
              <Link href={SITE_CONFIG.secondaryCta.href} className="lac-btn lac-btn--outline-light">
                {SITE_CONFIG.secondaryCta.label}
              </Link>
            </div>
          </div>

          <div className="lac-hero__portrait-wrap">
            <div className="lac-hero__portrait-frame">
              <div className="lac-hero__portrait-inner">
                <img
                  src="/images/stacey-portrait.jpg"
                  alt="Stacey-Marie Ellis, aesthetics practitioner"
                  width={516}
                  height={926}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three-Statement Trust Strip (Replaces four-item dermatologist strip) */}
      <section className="lac-trust-strip" aria-label="Consultation principles">
        <div className="lac-trust-strip__inner">
          {HOME_TRUST_STRIP.map((statement) => (
            <div key={statement} className="lac-trust-item">
              <svg
                className="lac-trust-item__icon"
                viewBox="0 0 512 512"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm0 48c110.532 0 200 89.451 200 200 0 110.532-89.451 200-200 200-110.532 0-200-89.451-200-200 0-110.532 89.451-200 200-200m140.204 130.267l-22.536-22.718c-4.667-4.705-12.265-4.736-16.97-.068L215.346 303.697l-59.792-60.277c-4.667-4.705-12.265-4.736-16.97-.069l-22.719 22.536c-4.705 4.667-4.736 12.265-.068 16.971l90.781 91.516c4.667 4.705 12.265 4.736 16.97.068l172.589-171.204c4.704-4.668 4.734-12.266.067-16.971z" />
              </svg>
              <span>{statement}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Three-Card Treatment Grid */}
      <section className="lac-section lac-section--cream">
        <div className="lac-container">
          <ScrollReveal direction="up">
            <div className="lac-section-header">
              <span className="lac-eyebrow">Treatments &amp; Consultations</span>
              <h2 className="lac-section-title">Explore your options</h2>
              <div className="lac-divider">
                <span className="lac-divider__line" />
              </div>
            </div>
          </ScrollReveal>

          <TreatmentCards />
        </div>
      </section>

      {/* 4. Meet Stacey (Uses upper-middle homepage editorial slot in place of unverified reviews) */}
      <section className="lac-section lac-section--oat">
        <div className="lac-container">
          <div className="lac-split">
            <ScrollReveal direction="left" className="lac-split__media">
              <div className="lac-media-card lac-media-card--landscape">
                <img
                  src="/images/clinic-reception.jpg"
                  alt="Welcoming interior at the clinic used by Stacey M Aesthetics"
                  width={1600}
                  height={899}
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" className="lac-split__content">
              <span className="lac-eyebrow">Your Practitioner</span>
              <h2 className="lac-section-title lac-section-title--serif">Meet Stacey</h2>
              <div className="lac-divider lac-divider--left">
                <span className="lac-divider__line" />
              </div>
              <p>
                I’m Stacey, the practitioner behind Stacey M Aesthetics. I take the time to understand what brings you in, talk through what might suit you and make sure you feel comfortable asking questions.
              </p>
              <Link href="/meet-stacey/" className="lac-text-link">
                <span>More about Stacey</span>
                <span aria-hidden="true">→</span>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. What to expect (3-step consultation flow) */}
      <section className="lac-section lac-section--ivory">
        <div className="lac-container">
          <ScrollReveal direction="up">
            <div className="lac-section-header">
              <span className="lac-eyebrow">Your Consultation Journey</span>
              <h2 className="lac-section-title">What to expect</h2>
              <div className="lac-divider">
                <span className="lac-divider__line" />
              </div>
            </div>
          </ScrollReveal>

          <div className="lac-steps-grid">
            {HOME_STEPS.map((item, idx) => (
              <ScrollReveal key={item.title} direction="up" delayMs={idx * 90}>
                <div className="lac-step-card">
                  <span className="lac-step-card__num">{item.step}</span>
                  <h3 className="lac-step-card__title">{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Your appointment in Chelmsford */}
      <section className="lac-section lac-section--blush">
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
              <span className="lac-eyebrow">Chelmsford, Essex</span>
              <h2 className="lac-section-title lac-section-title--serif">
                Your appointment in Chelmsford
              </h2>
              <div className="lac-divider lac-divider--left">
                <span className="lac-divider__line" />
              </div>
              <p style={{ marginBottom: '26px' }}>
                Stacey sees clients by appointment in Chelmsford. Message her to ask about availability and confirm where to go.
              </p>
              <Link href={SITE_CONFIG.headerCta.href} className="lac-btn lac-btn--primary">
                {SITE_CONFIG.headerCta.label}
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 7. Common questions (Interactive Essential Addons Accordion) */}
      <section className="lac-section lac-section--cream">
        <div className="lac-container">
          <ScrollReveal direction="up">
            <div className="lac-section-header">
              <span className="lac-eyebrow">FAQs</span>
              <h2 className="lac-section-title">Common questions</h2>
              <div className="lac-divider">
                <span className="lac-divider__line" />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delayMs={80}>
            <FaqAccordion items={HOME_FAQS} idPrefix="home-faq" />
          </ScrollReveal>
        </div>
      </section>

      {/* 8. Final Consultation CTA Banner */}
      <section className="lac-cta-banner">
        <ScrollReveal direction="up" className="lac-cta-banner__inner">
          <h2 className="lac-cta-banner__title">Ready to talk through your options?</h2>
          <div className="lac-divider">
            <span className="lac-divider__line" />
          </div>
          <p className="lac-cta-banner__body">
            If you have something in mind or just want to ask a few questions, Stacey would be happy to hear from you.
          </p>
          <Link href={SITE_CONFIG.headerCta.href} className="lac-btn lac-btn--primary">
            {SITE_CONFIG.headerCta.label}
          </Link>
        </ScrollReveal>
      </section>
    </>
  );
}

