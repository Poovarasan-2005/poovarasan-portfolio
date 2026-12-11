import { Code2, Cpu, Database, Globe, Layers, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  Code2,
  Globe,
  Database,
  Wrench,
  Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="section reveal" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Layers size={15} aria-hidden="true" />
            Technical Skills
          </span>
          <h2 id="skills-heading" className="section-title">
            Tools, Languages &amp; Core Computer Science Foundations
          </h2>
          <p className="section-subtitle">
            Technologies and engineering fundamentals applied across academic coursework and
            full-stack projects.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => {
            const IconComponent = ICON_MAP[category.iconName] || Code2;
            return (
              <article
                key={category.id}
                className="glass-card glass-card--interactive skill-card"
              >
                <div className="skill-card__head">
                  <div className="skill-card__icon" aria-hidden="true">
                    <IconComponent size={20} />
                  </div>
                  <h3 className="skill-card__title">{category.title}</h3>
                </div>

                <p className="skill-card__desc">{category.description}</p>

                <div className="skill-tags">
                  {category.skills.map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
