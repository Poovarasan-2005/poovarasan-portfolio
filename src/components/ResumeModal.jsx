import { useEffect } from 'react';
import { FileWarning, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="glass-card modal-card" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <FileWarning size={22} color="#fbbf24" aria-hidden="true" />
            <h3 id="resume-modal-title" style={{ margin: 0, fontFamily: 'var(--font-display)' }}>
              Resume PDF Placeholder
            </h3>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ margin: '0 0 14px', color: 'var(--text-secondary)' }}>
          No fabricated resume is included in this project. To activate the live PDF download:
        </p>

        <ol style={{ margin: '0 0 20px', paddingLeft: 20, color: 'var(--text-muted)', display: 'grid', gap: 8 }}>
          <li>
            Add your real resume PDF at{' '}
            <code>public/resume/{PROFILE.resume.fileName}</code>.
          </li>
          <li>
            Open <code>src/data/portfolioData.js</code> and change{' '}
            <code>resume.isConfigured</code> to <code>true</code>.
          </li>
        </ol>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
