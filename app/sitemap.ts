import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://shinas-new-portfolio.vercel.app/' },
    { url: 'https://shinas-new-portfolio.vercel.app/contact' },
  ];
}
