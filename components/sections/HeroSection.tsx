import React from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, FolderGit2 } from 'lucide-react';
import { HERO_DATA } from '@/data/portfolio';
import styles from './HeroSection.module.css';
import {
  Asterisk,
  DotMatrix,
  Ring,
} from '@/components/ui/DecorativeShapes';
import { BrutalistButton } from '@/components/ui/BrutalistButton';

export function HeroSection() {
  return (
    <section id="home" className={`panel hero ${styles.heroReference}`}>
      <Asterisk className="hero-star" parallaxSpeed={-0.35} />

      <div className="hero-copy">
        <p className="hero-greeting" data-hero-stagger="">
          {HERO_DATA.greeting}
        </p>
        <h1 className="hero-title">
          <span className="mask-wrap">
            <span className="mask-line hero-name-line" data-hero-line="">
              Muhammed
            </span>
          </span>
          <span className="mask-wrap">
            <span className="mask-line hero-name-line" data-hero-line="">
              Shinas P
            </span>
          </span>
        </h1>

        <p className="hero-intro" data-hero-stagger="">
          {HERO_DATA.intro}
        </p>

        <div className="hero-ctas" data-hero-stagger="">
          <BrutalistButton variant="lime" href="#projects">
            <FolderGit2 size={20} strokeWidth={2.5} aria-hidden="true" />
            <span>View My Work</span>
          </BrutalistButton>
          <BrutalistButton variant="peach" href="/contact">
            <span>Let’s Connect</span>
            <ArrowUpRight size={20} strokeWidth={2.75} aria-hidden="true" />
          </BrutalistButton>
        </div>

        <a
          href="#about"
          className="scroll-cue"
          data-hero-stagger=""
          aria-label="Scroll down to About Me section"
        >
          <span className="scroll-cue-icon">
            <ArrowDown size={16} strokeWidth={2.75} aria-hidden="true" />
          </span>
          <span>Scroll to explore</span>
        </a>
      </div>

      <div className="hero-photo">
        <div className="hero-portrait-stage">
          <div className="photo-block" data-hero-block="" aria-hidden="true" />
          <span className={styles.pinkArc} aria-hidden="true" />
          <div className="hero-img-wrap" data-hero-photo="">
            <Image
              src={HERO_DATA.image}
              alt={HERO_DATA.imageAlt}
              width={1122}
              height={1402}
              priority
              sizes="(max-width: 767px) min(320px, calc(100vw - 36px)), (max-width: 1023px) min(440px, 90vw), min(620px, 50vw)"
              className="hero-img"
            />
          </div>
          <DotMatrix className="hero-dots" />
          <Ring className="hero-ring" parallaxSpeed={0.3} />
        </div>
      </div>
    </section>
  );
}
