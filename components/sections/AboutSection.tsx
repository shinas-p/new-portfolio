import React from 'react';
import { ABOUT_DATA } from '@/data/portfolio';
import { Asterisk, Ring, Scallops } from '@/components/ui/DecorativeShapes';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function AboutSection() {
  const words = ABOUT_DATA.quote.split(' ');
  const highlightSet = new Set(ABOUT_DATA.highlights);

  return (
    <section id="about" className="panel about">
      <div className="about-band" data-about-band="" aria-hidden="true" />
      <Scallops color="purple" align="right" />
      <Asterisk className="about-star" parallaxSpeed={-0.3} />
      <Ring className="about-ring" parallaxSpeed={0.25} />

      <div className="about-layout">
        <div className="about-header">
          <SectionHeading eyebrow="01 / WHO I AM" title={ABOUT_DATA.heading} />
          <p className="about-tagline brutal pink" data-reveal-up="">
            {ABOUT_DATA.tagline}
          </p>
        </div>

        <blockquote className="about-quote" data-word-reveal="">
          <span className="quote-mark" aria-hidden="true">
            “
          </span>
          {words.map((word, idx) => {
            const isHighlighted = highlightSet.has(word);
            return (
              <React.Fragment key={`${word}-${idx}`}>
                <span
                  className={`reveal-word ${isHighlighted ? 'word-highlight' : ''}`}
                >
                  {word}
                </span>{' '}
              </React.Fragment>
            );
          })}
          <span className="quote-mark" aria-hidden="true">
            ”
          </span>
        </blockquote>
      </div>
    </section>
  );
}
