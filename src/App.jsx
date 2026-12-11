import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Education from './components/Education';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import NotFound from './components/NotFound';
import ResumeModal from './components/ResumeModal';
import { NAV_ITEMS, PROFILE } from './data/portfolioData';

const isHomePath = (pathname) => pathname === '/' || pathname === '/index.html';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return window.localStorage.getItem('portfolio-theme') || 'dark';
  });
  const [activeSection, setActiveSection] = useState('home');
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const isNotFound = !isHomePath(pathname);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (isNotFound) return undefined;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const sectionElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    sectionElements.forEach((el) => navObserver.observe(el));

    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    return () => {
      navObserver.disconnect();
      revealObserver.disconnect();
    };
  }, [isNotFound]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleResumeAction = () => {
    if (PROFILE.resume.isConfigured) {
      const link = document.createElement('a');
      link.href = PROFILE.resume.filePath;
      link.download = PROFILE.resume.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setResumeModalOpen(true);
    }
  };

  const handleNavigateHome = (targetSectionId = 'home') => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    requestAnimationFrame(() => {
      const el = document.getElementById(targetSectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-orb ambient-orb--blue" />
        <div className="ambient-orb ambient-orb--purple" />
      </div>

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        isNotFound={isNotFound}
        onNavigateHome={handleNavigateHome}
      />

      <main id="main-content">
        {isNotFound ? (
          <NotFound onGoHome={handleNavigateHome} />
        ) : (
          <>
            <Hero onResumeAction={handleResumeAction} />
            <About />
            <Skills />
            <Projects />
            <Certifications />
            <Education />
            <ResumeSection onResumeAction={handleResumeAction} />
            <Contact />
          </>
        )}
      </main>

      <Footer />
      {!isNotFound && <ScrollToTop />}
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </div>
  );
}
