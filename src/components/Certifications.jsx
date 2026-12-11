import { useState } from 'react';
import { Award, Image } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

const CATEGORIES = [
  'All',
  'Industry Simulation',
  'Technical Certification',
  'Virtual Internship',
  'Core Foundation',
  'Academic Program',
];

export default function Certifications() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleCerts =
    selectedCategory === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === selectedCategory);

  return (
    <section
      id="certifications"
      className="section reveal"
      aria-labelledby="certifications-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Award size={15} aria-hidden="true" />
            Certifications &amp; Simulations
          </span>
          <h2 id="certifications-heading" className="section-title">
            Continuous Learning &amp; Industry Simulations
          </h2>
          <p className="section-subtitle">
            Verified programs, job simulations, and foundational engineering coursework completed
            to strengthen practical skills.
          </p>
        </div>

        <div className="cert-filters" role="group" aria-label="Filter certifications by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`filter-pill ${selectedCategory === category ? 'filter-pill--active' : ''}`}
              aria-pressed={selectedCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="cert-grid">
          {visibleCerts.map((cert) => (
            <article
              key={cert.id}
              className="glass-card glass-card--interactive cert-card"
            >
              <div className="cert-card__top">
                <div className="cert-card__icon" aria-hidden="true">
                  <Award size={19} />
                </div>
                <span className="cert-card__category">{cert.category}</span>
              </div>

              <div>
                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__org">{cert.organization}</p>
              </div>

              {cert.imagePath ? (
                <img
                  src={cert.imagePath}
                  alt={`${cert.organization} — ${cert.title} certificate`}
                  loading="lazy"
                  style={{ borderRadius: 8, border: '1px solid var(--border-subtle)' }}
                />
              ) : (
                <div className="cert-card__placeholder">
                  <Image size={14} aria-hidden="true" />
                  <span>Certificate image slot (add asset in public/assets/certificates/)</span>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
