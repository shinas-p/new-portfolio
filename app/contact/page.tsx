import type { Metadata } from 'next';
import { MotionOrchestrator } from '@/components/animations/MotionOrchestrator';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ContactSection } from '@/components/sections/ContactSection';

export const metadata: Metadata = {
  title: "Let's Connect | Shinas P",
  description:
    'Get in touch with Muhammed Shinas P via email, WhatsApp, GitHub, or LinkedIn.',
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
