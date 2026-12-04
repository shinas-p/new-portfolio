import React from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, FolderGit2 } from 'lucide-react';
import { HERO_DATA } from '@/data/portfolio';
import {
  Asterisk,
  DotMatrix,
  Ring,
  Scallops,
} from '@/components/ui/DecorativeShapes';
import { BrutalistButton } from '@/components/ui/BrutalistButton';

export function HeroSection() {
  return (
    <section id="home" className="panel hero">
      <Scallops color="red" align="left" />
      <Asterisk className="hero-star" parallaxSpeed={-0.35} />
      <Ring className="hero-ring" parallaxSpeed={0.3} />

      <div className="hero-copy">
        <h1 className="hero-title">
          <span className="mask-wrap">
            <span className="mask-line" data-hero-line="">
              {HERO_DATA.greeting}
            </span>
          </span>
          <span className="mask-wrap">
            <span className="mask-line hero-name-highlight" data-hero-line="">
              {HERO_DATA.name}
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
          <div className="photo-block" data-hero-block="" />
          <div className="hero-img-wrap" data-hero-photo="">
            <Image
              src={HERO_DATA.image}
              alt={HERO_DATA.imageAlt}
              width={900}
              height={1080}
              priority
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 50vw, 46vw"
              className="hero-img"
            />
          </div>
          <DotMatrix className="hero-dots" />
        </div>
      </div>
    </section>
  );
}
