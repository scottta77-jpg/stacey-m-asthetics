'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function PageTransition() {
  const pathname = usePathname();
  const [entering, setEntering] = useState(false);

  useEffect(() => {
    setEntering(true);
    const t = window.setTimeout(() => setEntering(false), 240);

    if (typeof window !== 'undefined' && window.location.hash) {
      const id = window.location.hash.slice(1);
      window.setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }

    return () => window.clearTimeout(t);
  }, [pathname]);

  return (
    <div
      className={`lac-page-transition${entering ? ' is-entering' : ''}`}
      aria-hidden="true"
    />
  );
}

