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

export default function HomePage() {
  return (
    <>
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
