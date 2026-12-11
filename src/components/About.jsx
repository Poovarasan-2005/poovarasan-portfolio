import { Compass, Target, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section reveal" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <User size={15} aria-hidden="true" />
            About Me
          </span>
          <h2 id="about-heading" className="section-title">
            Driven by Curiosity, Built on Engineering Fundamentals
          </h2>
          <p className="section-subtitle">
            Combining academic foundations in computer science with hands-on AI and full-stack
            application development.
          </p>
        </div>

        <div className="about-grid">
          <article className="glass-card about-card">
            <h3>Background &amp; Motivation</h3>
            <p>{PROFILE.introduction}</p>
            <p>
              Currently pursuing <strong>{PROFILE.education.degree}</strong> at{' '}
              <strong>{PROFILE.education.college}</strong> (graduating in{' '}
              <strong>{PROFILE.education.graduationYear}</strong>, CGPA{' '}
              <strong>{PROFILE.education.cgpa}</strong>), I enjoy turning real-world problems—such
              as campus item recovery and AI agent security—into structured, reliable software
              systems.
            </p>
          </article>

          <aside className="glass-card about-card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Target size={18} color="#3b82f6" aria-hidden="true" />
              Career Goal &amp; Interests
            </h3>
            <p>{PROFILE.careerGoal}</p>

            <div className="interest-list" aria-label="Career interests">
              {PROFILE.interests.map((interest) => (
                <span key={interest} className="chip">
                  <Compass size={13} aria-hidden="true" />
                  {interest}
                </span>
              ))}
            </div>

            {PROFILE.achievements?.length > 0 && (
              <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border-subtle)' }}>
                <p style={{ margin: '0 0 6px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Achievements &amp; Participation
                </p>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                  {PROFILE.achievements[0]}
                </p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
