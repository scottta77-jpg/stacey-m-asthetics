'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HEADER_NAV, SITE_CONFIG } from '@/data/siteContent';
import SplitHoverText from './SplitHoverText';

export default function Header() {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const isRouteActive = (href: string) => {
    if (href === '/') return pathname === '/';
    const cleanHref = href.split('#')[0];
    return pathname === cleanHref || pathname.startsWith(cleanHref);
  };

  return (
    <>
      <header className={`lac-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="lac-header__inner">
          <Link href="/" className="lac-header__logo" aria-label={SITE_CONFIG.brandName}>
            <img
              src="/images/stacey-m-aesthetics-logo.png"
              alt={SITE_CONFIG.brandName}
              width={323}
              height={92}
            />
          </Link>

          <nav className="lac-nav" aria-label="Main navigation">
            <ul className="lac-nav__list">
              {HEADER_NAV.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <li key={item.label} className="lac-nav__item">
                    <Link
                      href={item.href}
                      className={`lac-nav__link${active ? ' is-active' : ''}`}
                    >
                      <SplitHoverText text={item.label} />
                      {item.children && (
                        <svg
                          className="lac-nav__chevron"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      )}
                    </Link>

                    {item.children && (
                      <ul className="lac-submenu" aria-label={`${item.label} submenu`}>
                        {item.children.map((sub) => (
                          <li key={sub.label}>
                            <Link
                              href={sub.href}
                              className={`lac-submenu__link${
                                pathname === sub.href ? ' is-active' : ''
                              }`}
                            >
                              <SplitHoverText text={sub.label} />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            <Link href={SITE_CONFIG.headerCta.href} className="lac-header__cta">
              <SplitHoverText text={SITE_CONFIG.headerCta.label} />
            </Link>
          </nav>

          <button
            type="button"
            className="lac-hamburger"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </header>

      <div
        className={`lac-drawer-backdrop${drawerOpen ? ' is-open' : ''}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="mobile-navigation-drawer"
        className={`lac-drawer${drawerOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        <div className="lac-drawer__top">
          <Link
            href="/"
            className="lac-drawer__logo"
            onClick={() => setDrawerOpen(false)}
          >
            <img
              src="/images/stacey-m-aesthetics-logo.png"
              alt={SITE_CONFIG.brandName}
              width={200}
              height={57}
            />
          </Link>
          <button
            type="button"
            className="lac-drawer__close"
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <ul className="lac-drawer__list">
          {HEADER_NAV.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`lac-drawer__link${
                  isRouteActive(item.href) ? ' is-active' : ''
                }`}
                onClick={() => setDrawerOpen(false)}
              >
                <SplitHoverText text={item.label} />
              </Link>
              {item.children && (
                <ul className="lac-drawer__sublist">
                  {item.children
                    .filter((sub) => sub.href !== '/treatments/')
                    .map((sub) => (
                      <li key={sub.label}>
                        <Link
                          href={sub.href}
                          className="lac-drawer__sublink"
                          onClick={() => setDrawerOpen(false)}
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <div className="lac-drawer__cta-wrap">
          <Link
            href={SITE_CONFIG.headerCta.href}
            className="lac-drawer__cta"
            onClick={() => setDrawerOpen(false)}
          >
            <SplitHoverText text={SITE_CONFIG.headerCta.label} />
          </Link>
        </div>
      </aside>
    </>
  );
}

