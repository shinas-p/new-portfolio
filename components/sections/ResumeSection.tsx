import React from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { RESUME_DATA } from '@/data/portfolio';
import { Asterisk, Scallops } from '@/components/ui/DecorativeShapes';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BrutalistButton } from '@/components/ui/BrutalistButton';

export function ResumeSection() {
  return (
    <section id="resume" className="panel split resume">
      <Scallops color="red" align="left" />
      <Asterisk className="top-star purple-text" parallaxSpeed={0.3} />

      <div className="intro">
        <SectionHeading
          eyebrow="06 / CURRICULUM VITAE"
          title={RESUME_DATA.heading}
        />
        <h3 className="resume-sub" data-reveal-up="">
          {RESUME_DATA.subheading}
        </h3>
        <p className="resume-desc" data-reveal-up="">
          {RESUME_DATA.description}
        </p>

        <div className="buttons" data-reveal-up="">
          <BrutalistButton
            variant="lime"
            href={RESUME_DATA.resumePath}
            download
          >
            <Download size={20} strokeWidth={2.75} aria-hidden="true" />
            <span>Download Resume</span>
          </BrutalistButton>
          <BrutalistButton
            variant="peach"
            href={RESUME_DATA.cvPath}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>View CV</span>
            <ExternalLink size={20} strokeWidth={2.75} aria-hidden="true" />
          </BrutalistButton>
        </div>
      </div>

      <div className="resume-art" aria-hidden="true">
        <div className="resume-bg-block" data-reveal-block="" />
        <div className="resume-paper brutal" data-float="">
          <div className="paper-top-meta">
            <span className="pdf-badge brutal pink">PDF FILE</span>
          </div>
          <div className="lime paper-head">
            <span>SHINAS P</span>
            <small>ASPIRING WEB DEVELOPER</small>
          </div>
          {['PROFILE', 'EDUCATION', 'SKILLS', 'PROJECTS'].map((group) => (
            <div className="paper-group" key={group}>
              <b>{group}</b>
              <i />
              <i />
              <i />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
