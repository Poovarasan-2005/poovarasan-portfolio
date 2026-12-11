import { ArrowDownRight, Download, Github, Linkedin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero({ onResumeAction }) {
  return (
    <section id="home" className="section hero" aria-label="Introduction">
      <div className="container hero__grid">
        <div>
          <div className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            <span>Open to Software Engineering &amp; AI Internships</span>
          </div>

          <h1 className="hero__title">
            Hi, I&apos;m <span className="gradient-text">{PROFILE.name}</span>
          </h1>

          <p className="hero__role">
            {PROFILE.headline} · {PROFILE.tagline}
          </p>

          <p className="hero__intro">{PROFILE.introduction}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowDownRight size={18} />
            </a>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={onResumeAction}
            >
              <Download size={18} />
              <span>Download Resume</span>
            </button>
          </div>

          <div className="hero__socials">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <aside className="glass-card profile-card" aria-label="Academic and career snapshot">
          <div className="profile-card__header">
            <div className="profile-avatar" aria-hidden="true">
              {PROFILE.shortMark}
            </div>
            <div>
              <h2 className="profile-card__name">{PROFILE.name}</h2>
              <p className="profile-card__sub">{PROFILE.education.college}</p>
            </div>
          </div>

          <dl className="profile-facts">
            <div className="profile-fact">
              <dt>Degree</dt>
              <dd>B.E. CSE</dd>
            </div>
            <div className="profile-fact">
              <dt>Graduation</dt>
              <dd>Class of {PROFILE.education.graduationYear}</dd>
            </div>
            <div className="profile-fact">
              <dt>CGPA</dt>
              <dd>{PROFILE.education.cgpa}</dd>
            </div>
            <div className="profile-fact">
              <dt>Primary Focus</dt>
              <dd>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={14} color="#8b5cf6" aria-hidden="true" />
                  AI &amp; Full-Stack
                </span>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
