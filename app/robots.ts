import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    sitemap: 'https://shinasp.vercel.app/sitemap.xml',
    rules: {
      userAgent: '*',
      allow: '/',
    },
  };
}
