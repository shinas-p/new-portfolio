import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA } from '@/data/portfolio';
import { Asterisk, Scallops } from '@/components/ui/DecorativeShapes';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LedgifyIllustration } from '@/components/illustrations/SectionArt';

export function ProjectsSection() {
  return (
    <section id="projects" className="panel projects" data-projects-section="">
      <div className="projects-bg-band" aria-hidden="true" />
      <Scallops color="purple" align="right" />
      <Asterisk className="top-star" parallaxSpeed={0.35} />

      <div className="projects-header">
        <SectionHeading
          title="My Projects"
          subtitle="Ideas imagined. Solutions built."
        />
        <div className="projects-count-badge brutal lime" aria-hidden="true">
          <span>06</span>
          <small>LIVE BUILDS</small>
        </div>
      </div>

      <div className="projects-pin-stage" data-projects-pin="">
        <div className="projects-viewport" data-projects-viewport="">
          <div className="project-track" data-projects-track="">
          {PROJECTS_DATA.map((project, idx) => (
            <article
              key={project.name}
              data-project-card=""
              className={`brutal project-card ${
                idx % 2 === 1 ? 'project-card-offset' : ''
              }`}
            >
              <div className={`project-media ${project.color}`}>
                <div className="project-media-top">
                  <span className="project-num">PROJECT / {project.number}</span>
                  <span className="project-cat">{project.category}</span>
                </div>

                <div className="project-frame">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      width={1280}
                      height={800}
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 46vw, 440px"
                      className="project-screenshot"
                    />
                  ) : (
                    <LedgifyIllustration />
                  )}
                </div>
              </div>

              <div className="project-body">
                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  <span className="project-role">{project.role}</span>
                </div>
                <p className="project-desc">{project.description}</p>

                <div className="project-tags">
                  {project.stack.map((tech) => (
                    <span key={tech} className="project-tag project-stack-tag">
                      {tech}
                    </span>
                  ))}
                  {project.highlights.slice(0, 2).map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-footer">
                  <a
                    className={`brutal-btn btn-${project.color} project-cta`}
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>View Project</span>
                    <ArrowUpRight size={18} strokeWidth={2.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
