import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://shinas-p.vercel.app',
      lastModified: new Date('2026-12-05'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
