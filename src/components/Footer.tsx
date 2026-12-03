import React from 'react';
import Link from 'next/link';
import { FOOTER_NAV, SITE_CONFIG } from '@/data/siteContent';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="lac-footer">
      <div className="lac-footer__top">
        <div className="lac-footer__top-inner">
          <p className="lac-footer__social-label">
            Connect with Stacey for availability and consultation enquiries
          </p>
          <a
            href={SITE_CONFIG.externalEnquiryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="lac-footer__social-btn"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
            </svg>
            <span>{SITE_CONFIG.externalEnquiryCta.label}</span>
          </a>
        </div>
      </div>

      <div className="lac-footer__main">
        <div>
          <Link href="/" className="lac-footer__logo" aria-label={SITE_CONFIG.brandName}>
            <img
              src="/images/logo-dark.svg"
              alt={SITE_CONFIG.brandName}
              width={210}
              height={51}
            />
          </Link>
          <p className="lac-footer__desc">{SITE_CONFIG.footer.description}</p>
          <p className="lac-footer__loc">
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
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{SITE_CONFIG.footer.location}</span>
          </p>
        </div>

        <div>
          <h2 className="lac-footer__heading">Explore</h2>
          <ul className="lac-footer__links">
            {FOOTER_NAV.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="lac-footer__heading">Consultations</h2>
          <p className="lac-footer__desc">
            Appointments in Chelmsford, Essex are by arrangement following a personalised consultation.
          </p>
          <Link href={SITE_CONFIG.headerCta.href} className="lac-btn lac-btn--primary">
            {SITE_CONFIG.headerCta.label}
          </Link>
        </div>
      </div>

      <div className="lac-footer__bottom">
        <p>© {currentYear} {SITE_CONFIG.brandName}</p>
      </div>
    </footer>
  );
}

