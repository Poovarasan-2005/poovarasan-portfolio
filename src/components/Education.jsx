import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Education() {
  const { education } = PROFILE;

  return (
    <section id="education" className="section reveal" aria-labelledby="education-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <GraduationCap size={15} aria-hidden="true" />
            Education
          </span>
          <h2 id="education-heading" className="section-title">
            Academic Background
          </h2>
        </div>

        <article className="glass-card education-card">
          <div>
            <span className="chip">{education.status}</span>
            <h3 className="education-card__degree">{education.degree}</h3>
            <p className="education-card__college">{education.college}</p>
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>
              Core focus across Object-Oriented Programming, Database Management Systems, Operating
              Systems, Computer Networks, and applied AI engineering.
            </p>
          </div>

          <div className="education-metrics">
            <div className="metric-box">
              <span className="metric-box__label">Graduation Year</span>
              <span className="metric-box__value gradient-text">{education.graduationYear}</span>
            </div>
            <div className="metric-box">
              <span className="metric-box__label">CGPA</span>
              <span className="metric-box__value gradient-text">{education.cgpa}</span>
            </div>
          </div>
        </article>

        {education.history && education.history.length > 1 && (
          <div className="education-history" aria-label="Earlier academic history">
            {education.history
              .filter((item) => item.id !== 'be-cse')
              .map((item) => (
                <article key={item.id} className="glass-card education-subcard">
                  <div>
                    <span className="cert-card__category">{item.year}</span>
                    <h4 className="education-subcard__title">{item.level}</h4>
                    <p className="education-subcard__school">{item.institution}</p>
                  </div>
                  <div className="metric-box" style={{ minWidth: 110 }}>
                    <span className="metric-box__label">{item.scoreLabel}</span>
                    <span className="metric-box__value gradient-text">{item.scoreValue}</span>
                  </div>
                </article>
              ))}
          </div>
        )}
      </div>
    </section>
  );
}
