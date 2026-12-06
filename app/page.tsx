import type { Metadata } from 'next';
import { MotionOrchestrator } from '@/components/animations/MotionOrchestrator';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { AchievementsSection } from '@/components/sections/AchievementsSection';
import { ResumeSection } from '@/components/sections/ResumeSection';
import { ThanksSection } from '@/components/sections/ThanksSection';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const profile = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: 'https://shinas-new-portfolio.vercel.app/',
  mainEntity: {
    '@type': 'Person',
    '@id': 'https://shinas-new-portfolio.vercel.app/#person',
    name: 'Muhammed Shinas P',
    alternateName: 'Shinas P',
    url: 'https://shinas-new-portfolio.vercel.app/',
    image: 'https://shinas-new-portfolio.vercel.app/assets/hero.webp',
    description: 'BCA student and aspiring web developer',
    sameAs: [
      'https://github.com/shinas-p',
      'https://www.linkedin.com/in/muhammed-shinas-p',
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, '\\u003c') }} />
      <MotionOrchestrator />
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <AchievementsSection />
        <ResumeSection />
        <ThanksSection />
      </main>
      <Footer />
    </>
  );
}
