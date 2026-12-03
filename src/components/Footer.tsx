import React from 'react';
import Link from 'next/link';
import { FOOTER_NAV, SITE_CONFIG } from '@/data/siteContent';
import SplitHoverText from './SplitHoverText';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="lac-footer">
      {/* Row 1: Follow Us strip (#F7F5F4 — exact reference template top footer row) */}
      <div className="lac-footer__top">
        <p className="lac-footer__top-title">Follow Us for more updates</p>
        <div className="lac-footer__socials">
          <a
            href={SITE_CONFIG.directMessageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lac-footer__social-icon"
            aria-label="Stacey M Aesthetics social profile"
          >
            <svg width="15" height="15" viewBox="0 0 320 512" fill="currentColor" aria-hidden="true">
              <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
            </svg>
          </a>
          <Link
            href={SITE_CONFIG.messageCta.href}
            className="lac-footer__social-icon"
            aria-label="Message Us"
          >
            <svg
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
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Row 2: Visit Us 2-Column Layout (#DFDAD4 — exact reference template middle row) */}
      <div className="lac-footer__main">
        <div>
          <p className="lac-footer__visit-label">Visit Us</p>
          <div className="lac-footer__map-wrap">
            <iframe
              title="Art Skin Clinic, Chelmsford location map"
              src={`https://www.google.com/maps?q=${SITE_CONFIG.footer.mapQuery}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="lac-footer__right">
          <Link
            href="/"
            className="lac-footer__logo"
            aria-label={SITE_CONFIG.brandName}
          >
            <img
              src="/images/logo-dark.svg"
              alt={SITE_CONFIG.brandName}
              width={220}
              height={54}
            />
          </Link>

          <ul className="lac-footer__info-list">
            <li className="lac-footer__info-item">
              <svg viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                <path d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z" />
              </svg>
              <span>{SITE_CONFIG.footer.location}</span>
            </li>
            <li className="lac-footer__info-item">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <span>{SITE_CONFIG.footer.description}</span>
            </li>
          </ul>

          <ul className="lac-footer__nav-inline" aria-label="Footer navigation">
            {FOOTER_NAV.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  <SplitHoverText text={link.label} />
                </Link>
              </li>
            ))}
          </ul>

          <Link href={SITE_CONFIG.headerCta.href} className="lac-footer__cta">
            <SplitHoverText text={SITE_CONFIG.headerCta.label} />
          </Link>
        </div>
      </div>

      {/* Row 3: Copyright bar */}
      <div className="lac-footer__bottom">
        <p>
          © {currentYear} {SITE_CONFIG.brandName} | All Rights Reserved |{' '}
          <a
            href="https://cornerstonedg.com"
            target="_blank"
            rel="noopener noreferrer"
            className="lac-footer__credit"
          >
            <SplitHoverText text="Built by Cornerstone Digital" />
          </a>
        </p>
      </div>
    </footer>
  );
}
