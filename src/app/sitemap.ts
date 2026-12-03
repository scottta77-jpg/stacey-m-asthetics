import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/data/siteContent';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '/',
    '/treatments/',
    '/treatments/lip-fillers/',
    '/treatments/facial-fillers/',
    '/meet-stacey/',
    '/contact/',
  ];

  return routes.map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '/' ? 1 : 0.8,
  }));
}

