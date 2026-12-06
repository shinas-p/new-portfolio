import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    sitemap: 'https://shinas-new-portfolio.vercel.app/sitemap.xml',
    rules: {
      userAgent: '*',
      allow: '/',
    },
  };
}
