import { Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p style={{ margin: 0 }}>
          &copy; {year} {PROFILE.name}. Built with React &amp; Vite.
        </p>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="social-pill"
            aria-label="GitHub profile"
          >
            <Github size={15} />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="social-pill"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={15} />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
