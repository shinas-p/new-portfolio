import React from 'react';
import { EDUCATION_DATA } from '@/data/portfolio';
import { Asterisk, Scallops } from '@/components/ui/DecorativeShapes';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionArt } from '@/components/illustrations/SectionArt';

export function EducationSection() {
  return (
    <section id="education" className="panel split education-section">
      <Scallops color="purple" align="left" />
      <Asterisk className="split-star" parallaxSpeed={0.35} />

      <div className="intro">
        <SectionHeading
          title={
            <>
              MY
              <br />
              EDUCATION
            </>
          }
          subtitle="Learning today. Building tomorrow."
        />
        <SectionArt kind="book" />
      </div>

      <div className="timeline" data-timeline="">
        <div className="timeline-track" aria-hidden="true">
          <div className="timeline-progress" data-timeline-line="" />
        </div>

        {EDUCATION_DATA.map((item) => (
          <div className="timeline-row" key={item.title} data-timeline-card="">
            <span className={`number ${item.color}`} data-timeline-badge="">
              {item.number}
            </span>
            <article className={`brutal timeline-card ${item.color}`}>
              <h3>{item.title}</h3>
              <p className="timeline-school">{item.institution}</p>
              <div className="timeline-meta">
                <small className="timeline-place">{item.location}</small>
                {item.period && (
                  <span className="timeline-period">{item.period}</span>
                )}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
