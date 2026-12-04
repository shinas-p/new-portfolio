import React from 'react';
import { Code2, Laptop, Sparkles, Users } from 'lucide-react';
import { SKILLS_DATA, type SkillCategory } from '@/data/portfolio';
import { Asterisk, Scallops } from '@/components/ui/DecorativeShapes';
import { SectionHeading } from '@/components/ui/SectionHeading';

function SkillIcon({ name }: { name: SkillCategory['iconName'] }) {
  switch (name) {
    case 'code':
      return <Code2 size={24} strokeWidth={2.5} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles size={24} strokeWidth={2.5} aria-hidden="true" />;
    case 'laptop':
      return <Laptop size={24} strokeWidth={2.5} aria-hidden="true" />;
    case 'users':
      return <Users size={24} strokeWidth={2.5} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="panel skills-section">
      <Scallops color="red" align="left" />
      <Asterisk className="top-star" parallaxSpeed={-0.3} />

      <SectionHeading
        eyebrow="03 / CAPABILITIES"
        title="SKILLS & TOOLS"
        subtitle="Always learning. Always building."
        centered
      />

      <div className="skills-bento" data-bento-grid="">
        {SKILLS_DATA.map((category, idx) => (
          <article
            key={category.title}
            data-bento-card=""
            className={`brutal skill-card ${category.color} ${
              idx === 0 ? 'skill-card-featured' : ''
            }`}
          >
            <div className="skill-card-head">
              <div className="skill-card-title-row">
                <span className="tag" data-badge-pop="">
                  {category.number}
                </span>
                <h3>{category.title}</h3>
              </div>
              <span className="skill-icon-box" aria-hidden="true">
                <SkillIcon name={category.iconName} />
              </span>
            </div>

            <p className="skill-card-sub">{category.subtitle}</p>

            <ul className="skill-pills">
              {category.items.map((item) => (
                <li key={item} className="skill-pill">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
