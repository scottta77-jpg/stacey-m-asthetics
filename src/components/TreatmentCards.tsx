import React from 'react';
import Link from 'next/link';
import { TREATMENT_CARDS } from '@/data/siteContent';
import ScrollReveal from './ScrollReveal';

export default function TreatmentCards() {
  return (
    <div className="lac-cards-grid">
      {TREATMENT_CARDS.map((card, idx) => (
        <ScrollReveal key={card.title} direction="up" delayMs={idx * 90}>
          <article className="lac-infobox-card">
            <div className="lac-infobox-card__icon">
              <img
                src={card.iconSrc}
                alt=""
                width={100}
                height={100}
              />
            </div>
            <h3 className="lac-infobox-card__title">
              <Link href={card.href}>{card.title}</Link>
            </h3>
            <p className="lac-infobox-card__body">{card.body}</p>
            <Link href={card.href} className="lac-infobox-card__link">
              <span>{card.linkLabel}</span>
              <svg
                className="lac-infobox-card__arrow"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </article>
        </ScrollReveal>
      ))}
    </div>
  );
}

