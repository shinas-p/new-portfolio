import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://shinasp.vercel.app/' },
    { url: 'https://shinasp.vercel.app/contact' },
  ];
}
