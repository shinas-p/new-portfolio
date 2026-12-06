import type { Metadata } from 'next';
import { MotionOrchestrator } from '@/components/animations/MotionOrchestrator';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ContactSection } from '@/components/sections/ContactSection';

export const metadata: Metadata = {
  title: "Contact | Muhammed Shinas P",
  alternates: { canonical: '/contact' },
  description:
    'Get in touch with Muhammed Shinas P via email, WhatsApp, GitHub, or LinkedIn.',
  openGraph: {
    title: 'Contact | Muhammed Shinas P',
    description: 'Contact Muhammed Shinas P via email, WhatsApp, GitHub, or LinkedIn.',
    url: '/contact',
    type: 'website',
    siteName: 'Shinas P Portfolio',
  },
  twitter: { card: 'summary', title: 'Contact | Muhammed Shinas P', description: 'Contact Muhammed Shinas P.' },
};

export default function ContactPage() {
  return (
    <>
      <MotionOrchestrator />
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
