import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://specscribe.com';
  const lastModified = new Date();

  const routes = [
    '',
    '/features',
    '/how-it-works',
    '/pricing',
    '/faq',
    '/demo',
    '/trial',
    '/about',
    '/contact',
    '/security',
    '/blog',
    '/careers',
    '/privacy',
    '/terms'
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8
  }));
}
