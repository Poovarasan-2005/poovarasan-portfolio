import { AlertTriangle, Download, ExternalLink, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ResumeSection({ onResumeAction }) {
  const { resume } = PROFILE;

  return (
    <section id="resume" className="section reveal" aria-labelledby="resume-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <FileText size={15} aria-hidden="true" />
            Resume
          </span>
          <h2 id="resume-heading" className="section-title">
            Curriculum Vitae
          </h2>
          <p className="section-subtitle">
            View or download my official PDF resume for software engineering roles.
          </p>
        </div>

        <div className="glass-card resume-card">
          <div style={{ maxWidth: 640 }}>
            <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
              {PROFILE.name} — Software Engineering Resume (PDF)
            </h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              Includes academic credentials ({PROFILE.education.degree}, {PROFILE.education.college}),
              technical skills, featured projects, and certifications.
            </p>

            {!resume.isConfigured && (
              <div className="placeholder-banner" role="note">
                <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                <div>
                  <strong>Resume PDF Placeholder:</strong> Add your real PDF file at{' '}
                  <code>public/resume/{resume.fileName}</code> and set{' '}
                  <code>resume.isConfigured: true</code> in <code>src/data/portfolioData.js</code>.
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {resume.isConfigured && (
              <a
                href={resume.filePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <ExternalLink size={17} />
                <span>View PDF</span>
              </a>
            )}
            <button type="button" className="btn btn-primary" onClick={onResumeAction}>
              <Download size={18} />
              <span>{resume.isConfigured ? 'Download Resume (PDF)' : 'Resume Placeholder Info'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
