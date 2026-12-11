import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound({ onGoHome }) {
  return (
    <section className="not-found" aria-labelledby="not-found-heading">
      <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="glass-card not-found__card">
          <div className="not-found__code gradient-text">404</div>
          <h1 id="not-found-heading" style={{ margin: '0 0 12px', fontFamily: 'var(--font-display)' }}>
            Page Not Found
          </h1>
          <p style={{ margin: '0 0 24px', color: 'var(--text-muted)' }}>
            The route you visited does not exist on this portfolio. Return to the main page to
            explore projects, skills, and certifications.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => onGoHome('home')}>
            <ArrowLeft size={17} />
            <span>Back to Portfolio</span>
            <Compass size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
