import { ExternalLink, FolderGit2, Github, Image } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="section reveal" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <FolderGit2 size={15} aria-hidden="true" />
            Featured Projects
          </span>
          <h2 id="projects-heading" className="section-title">
            Practical Engineering &amp; AI-Driven Applications
          </h2>
          <p className="section-subtitle">
            End-to-end projects built with React, Vite, Python, FastAPI, and applied AI concepts.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="glass-card glass-card--interactive project-card"
            >
              <div className="project-card__media">
                <img
                  src={project.previewImage}
                  alt={project.previewAlt}
                  className="project-card__img"
                  loading="lazy"
                />
              </div>

              <div className="project-card__placeholder-note">
                <Image size={14} aria-hidden="true" />
                <span>{project.screenshotPlaceholderNote}</span>
              </div>

              <div className="project-card__body">
                <span className="project-card__badge">{project.badge}</span>

                <div>
                  <h3 className="project-card__title">{project.title}</h3>
                </div>

                <p className="project-card__desc">{project.description}</p>

                <ul className="project-features" aria-label={`${project.title} key features`}>
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <div className="project-tech" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="chip chip--neutral">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card__footer">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <Github size={17} />
                    <span>View Repository</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
