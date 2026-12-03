'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { TREATMENT_CARDS } from '@/data/siteContent';
import ScrollReveal from './ScrollReveal';
import SplitHoverText from './SplitHoverText';

export default function TreatmentCards() {
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const parallaxRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;

    const updateParallax = () => {
      const vh = window.innerHeight || 1;

      cardRefs.current.forEach((cardEl, idx) => {
        const trackEl = parallaxRefs.current[idx];
        if (!cardEl || !trackEl) return;

        const rect = cardEl.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;

        // Normalized progress: -1 at bottom of viewport -> +1 at top of viewport
        const cardCenter = rect.top + rect.height * 0.5;
        const progress = Math.max(-1, Math.min(1, (vh * 0.5 - cardCenter) / (vh * 0.65)));
        const shiftPx = progress * 44;

        trackEl.style.transform = `translate3d(0, ${shiftPx.toFixed(2)}px, 0)`;
      });
    };

    const onScrollOrResize = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return (
    <div className="lac-cards-grid">
      {TREATMENT_CARDS.map((card, idx) => (
        <ScrollReveal key={card.title} direction="up" delayMs={idx * 90}>
          <article
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className="lac-service-card"
          >
            {/* Oversized Parallax Background Layer */}
            <div
              ref={(el) => {
                parallaxRefs.current[idx] = el;
              }}
              className="lac-service-card__parallax"
              aria-hidden="true"
            >
              <img
                src={card.bgImageSrc}
                alt={card.bgAlt}
                width={card.bgImageWidth}
                height={card.bgImageHeight}
                className="lac-service-card__img"
                style={{ objectPosition: card.bgObjectPosition }}
              />
            </div>

            <div className="lac-service-card__scrim" aria-hidden="true" />

            <div className="lac-service-card__content">
              <h3 className="lac-service-card__title">
                <Link href={card.href} className="lac-service-card__stretched-link">
                  {card.title}
                </Link>
              </h3>
              <span className="lac-service-card__accent" aria-hidden="true" />
              <p className="lac-service-card__body">{card.body}</p>
              <span className="lac-service-card__link">
                <SplitHoverText text={card.linkLabel} />
                <svg
                  className="lac-service-card__arrow"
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
              </span>
            </div>
          </article>
        </ScrollReveal>
      ))}
    </div>
  );
}
