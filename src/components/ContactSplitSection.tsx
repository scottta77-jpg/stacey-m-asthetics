'use client';

import React, { useState } from 'react';
import { SITE_CONFIG } from '@/data/siteContent';
import SplitHoverText from './SplitHoverText';

interface ContactSplitSectionProps {
  id?: string;
  heading?: string;
  subheading?: string;
}

export default function ContactSplitSection({
  id,
  heading = 'Contact Us',
  subheading = 'Have a question or want to arrange a consultation in Chelmsford? Send us a message below and Stacey will get back to you.',
}: ContactSplitSectionProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id={id} className="lac-contact-split">
      <div className="lac-contact-split__photo">
        <img
          src="/images/clinic-treatment-room.jpg"
          alt="Treatment room used by Stacey M Aesthetics"
          width={1600}
          height={899}
        />
      </div>

      <div className="lac-contact-split__form-col">
        <div className="lac-contact-split__inner">
          <h2 className="lac-contact-split__heading">{heading}</h2>
          <p className="lac-contact-split__sub">{subheading}</p>

          {submitted ? (
            <div className="lac-form__status" role="status">
              <p style={{ marginBottom: '14px', fontWeight: 500 }}>
                Thank you for getting in touch with Stacey M Aesthetics.
              </p>
              <p style={{ marginBottom: '18px', fontSize: '14.5px' }}>
                For the fastest response regarding appointment availability in Chelmsford, you can also message us directly.
              </p>
              <a
                href={SITE_CONFIG.directMessageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lac-btn lac-btn--primary"
                style={{ width: '100%' }}
              >
                <SplitHoverText text="Message Us Directly" />
              </a>
            </div>
          ) : (
            <form className="lac-form" onSubmit={handleSubmit}>
              <div className="lac-form__row">
                <div className="lac-form__field">
                  <label htmlFor={`${id || 'home'}-name`}>Name *</label>
                  <input
                    id={`${id || 'home'}-name`}
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="lac-form__input"
                  />
                </div>
                <div className="lac-form__field">
                  <label htmlFor={`${id || 'home'}-phone`}>Phone *</label>
                  <input
                    id={`${id || 'home'}-phone`}
                    name="phone"
                    type="tel"
                    required
                    placeholder="Your phone number"
                    className="lac-form__input"
                  />
                </div>
              </div>

              <div className="lac-form__field">
                <label htmlFor={`${id || 'home'}-email`}>Email *</label>
                <input
                  id={`${id || 'home'}-email`}
                  name="email"
                  type="email"
                  required
                  placeholder="Your email address"
                  className="lac-form__input"
                />
              </div>

              <div className="lac-form__field">
                <label htmlFor={`${id || 'home'}-message`}>Message</label>
                <textarea
                  id={`${id || 'home'}-message`}
                  name="message"
                  placeholder="Tell us what you would like to discuss..."
                  className="lac-form__textarea"
                />
              </div>

              <button type="submit" className="lac-form__submit">
                <SplitHoverText text="Message Us" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

