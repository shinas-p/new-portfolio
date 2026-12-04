import React from 'react';
import { Award } from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '@/data/portfolio';
import { Asterisk, Scallops } from '@/components/ui/DecorativeShapes';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionArt } from '@/components/illustrations/SectionArt';

export function AchievementsSection() {
  return (
    <section id="achievements" className="panel split achievements-section">
      <Scallops color="hotpink" align="right" />
      <Asterisk className="split-star orange-text" parallaxSpeed={-0.3} />

      <div className="intro">
        <SectionHeading
          eyebrow="05 / MILESTONES"
          title={
            <span className="long-heading">
              Certificates
              <br />
              &amp; Achievements
            </span>
          }
          subtitle="Every milestone tells a story."
        />
        <SectionArt kind="trophy" />
      </div>

      <div className="stack" data-stagger-cards="">
        {ACHIEVEMENTS_DATA.map((item) => (
          <article
            key={item.title}
            data-stagger-card=""
            className={`brutal numbered achievement-card ${item.color}`}
          >
            <span className="number white">{item.number}</span>
            <div className="achievement-body">
              <div className="achievement-title-row">
                <h3>{item.title}</h3>
                <Award size={22} strokeWidth={2.5} aria-hidden="true" />
              </div>
              <p>{item.description}</p>
              <small className="achievement-note">{item.placeholderNote}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
