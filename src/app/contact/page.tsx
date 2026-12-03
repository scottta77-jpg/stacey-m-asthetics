import React from 'react';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/siteContent';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'Contact & Consultations | Stacey M Aesthetics',
  description:
    'Ask Stacey about appointments in Chelmsford, find out what happens at a consultation and get in touch on Facebook.',
  alternates: {
    canonical: '/contact/',
  },
  openGraph: {
    title: 'Contact & Consultations | Stacey M Aesthetics',
    description:
      'Ask Stacey about appointments in Chelmsford, find out what happens at a consultation and get in touch on Facebook.',
    url: '/contact/',
    images: ['/images/og-preview.jpg'],
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="lac-subhero">
        <div className="lac-subhero__bg" aria-hidden="true">
          <img
            src="/images/clinic-reception.jpg"
            alt=""
            width={1600}
            height={899}
          />
        </div>
        <div className="lac-subhero__overlay" aria-hidden="true" />
        <div className="lac-subhero__content">
          <span className="lac-subhero__eyebrow">Chelmsford, Essex</span>
          <h1 className="lac-subhero__title">Contact &amp; consultations</h1>
          <p className="lac-subhero__lead">
            If you’re interested in a treatment or have questions, get in touch with Stacey. A consultation gives you time to talk through your goals, ask questions and understand your options.
          </p>
        </div>
      </section>

      {/* What happens at your first appointment? & Lines & wrinkles consultation */}
      <section className="lac-section lac-section--cream">
        <div className="lac-container">
          <div className="lac-areas-grid">
            <ScrollReveal direction="left">
              <article className="lac-area-card" style={{ height: '100%' }}>
                <span className="lac-eyebrow">First Visit</span>
                <h2 className="lac-area-card__title">
                  What happens at your first appointment?
                </h2>
                <div className="lac-divider lac-divider--left">
                  <span className="lac-divider__line" />
                </div>
                <p>
                  Stacey will ask what you’d like to explore, discuss your suitability and explain any options that may be appropriate. If treatment is agreed, Stacey will discuss consent and the next steps with you.
                </p>
              </article>
            </ScrollReveal>

            <ScrollReveal direction="right" delayMs={90}>
              <article
                id="lines-and-wrinkles"
                className="lac-area-card"
                style={{ height: '100%' }}
              >
                <span className="lac-eyebrow">Personalised Consultation</span>
                <h2 className="lac-area-card__title">
                  Lines &amp; wrinkles consultation
                </h2>
                <div className="lac-divider lac-divider--left">
                  <span className="lac-divider__line" />
                </div>
                <p>
                  If you’d like to talk about facial lines or wrinkles, you can raise those concerns during a consultation. Stacey will discuss what you’re hoping for and whether there are options worth exploring.
                </p>
              </article>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Request a consultation (#request anchor — mirrors reference post-23 warm contact card) */}
      <section id="request" className="lac-section lac-section--oat">
        <div className="lac-container">
          <ScrollReveal direction="up">
            <div className="lac-request-card">
              <span
                className="lac-eyebrow"
                style={{ color: '#EAD2B0' }}
              >
                Direct Enquiry
              </span>
              <h2 className="lac-request-card__title">Request a consultation</h2>
              <div className="lac-divider">
                <span
                  className="lac-divider__line"
                  style={{ background: 'rgba(253, 248, 242, 0.45)' }}
                />
              </div>
              <p className="lac-request-card__body">
                Open Stacey’s Facebook profile and select <strong>Message</strong> to ask about availability or arrange a consultation.
              </p>
              <a
                href={SITE_CONFIG.externalEnquiryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="lac-btn lac-btn--primary"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
                <span>{SITE_CONFIG.externalEnquiryCta.label}</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Clinic location */}
      <section className="lac-section lac-section--ivory">
        <div className="lac-container">
          <div className="lac-split">
            <ScrollReveal direction="left" className="lac-split__media">
              <div className="lac-media-card lac-media-card--landscape">
                <img
                  src="/images/clinic-treatment-room.jpg"
                  alt="Treatment room used by Stacey M Aesthetics"
                  width={1600}
                  height={899}
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" className="lac-split__content">
              <span className="lac-eyebrow">Appointments</span>
              <h2 className="lac-section-title lac-section-title--serif">
                Clinic location
              </h2>
              <div className="lac-divider lac-divider--left">
                <span className="lac-divider__line" />
              </div>
              <p>
                Chelmsford, Essex. By appointment. Stacey will confirm the clinic address when you arrange your visit.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

