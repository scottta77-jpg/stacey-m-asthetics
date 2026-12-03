import React from 'react';
import type { Metadata } from 'next';
import ScrollReveal from '@/components/ScrollReveal';
import ContactSplitSection from '@/components/ContactSplitSection';

export const metadata: Metadata = {
  title: 'Contact & Consultations | Stacey M Aesthetics',
  description:
    'Ask Stacey about appointments in Chelmsford, find out what happens at a consultation and message us to arrange your visit.',
  alternates: {
    canonical: '/contact/',
  },
  openGraph: {
    title: 'Contact & Consultations | Stacey M Aesthetics',
    description:
      'Ask Stacey about appointments in Chelmsford, find out what happens at a consultation and message us to arrange your visit.',
    url: '/contact/',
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
            If you’re interested in a treatment or have questions, get in touch with us. A consultation gives you time to talk through your goals, ask questions and understand your options.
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

      {/* Contact Us / Message Us Split Form (#request anchor — exact reference template Contact Us design) */}
      <ContactSplitSection
        id="request"
        heading="Contact Us"
        subheading="Send us a message below to ask about availability or arrange a personalised consultation in Chelmsford."
      />

      {/* Clinic location */}
      <section className="lac-section lac-section--ivory">
        <div className="lac-container">
          <div className="lac-split">
            <ScrollReveal direction="left" className="lac-split__media">
              <div className="lac-media-card lac-media-card--landscape">
                <img
                  src="/images/clinic-suite-hallway.jpg"
                  alt="Clinic suite in Chelmsford"
                  width={1291}
                  height={726}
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
