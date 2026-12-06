import type { Metadata } from 'next';
import { Anton, Barlow_Condensed, Open_Sans } from 'next/font/google';
import './globals.css';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
});

const barlow = Barlow_Condensed({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-barlow',
  display: 'swap',
});

const openSans = Open_Sans({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-open-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://shinas-new-portfolio.vercel.app'),
  title: 'Muhammed Shinas P | Web Developer Portfolio',
  description:
    'Portfolio of Muhammed Shinas P (Shinas P), a BCA student and aspiring web developer from Calicut, Kerala. Explore his web projects, skills, education and resume.',
  keywords: [
    'Shinas P',
    'Muhammed Shinas P',
    'Web Developer Portfolio',
    'Next.js Developer',
    'React Developer',
    'Calicut Kerala',
  ],
  authors: [{ name: 'Muhammed Shinas P' }],
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    title: 'Muhammed Shinas P | Web Developer Portfolio',
    description:
      'Explore the education, skills, and web development projects of Muhammed Shinas P.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Shinas P Portfolio',
    images: [{ url: '/assets/hero.webp', alt: 'Muhammed Shinas P' }],
  },
  twitter: {
    card: 'summary',
    images: ['/assets/hero.webp'],
    title: 'Muhammed Shinas P | Web Developer Portfolio',
    description:
      'Explore the education, skills, and web development projects of Muhammed Shinas P.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${barlow.variable} ${openSans.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
