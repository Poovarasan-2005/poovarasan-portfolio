import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!values.message.trim() || values.message.trim().length < 15) {
      nextErrors.message = 'Please enter a message of at least 15 characters.';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedData(null);
      return;
    }

    setErrors({});
    setSubmittedData({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
    });
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="section reveal" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Mail size={15} aria-hidden="true" />
            Contact
          </span>
          <h2 id="contact-heading" className="section-title">
            Let&apos;s Connect
          </h2>
          <p className="section-subtitle">
            Reach out for software engineering internships, entry-level opportunities, or project
            collaborations.
          </p>
        </div>

        <div className="contact-grid">
          <div className="glass-card contact-info-card">
            <h3 style={{ margin: '0 0 10px', fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
              Direct Channels
            </h3>
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>
              Reach out directly via email, LinkedIn, GitHub, or phone.
            </p>

            <div className="contact-links">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item"
              >
                <div className="contact-link-item__icon" aria-hidden="true">
                  <Linkedin size={19} />
                </div>
                <div>
                  <span className="contact-link-item__label">LinkedIn</span>
                  <span className="contact-link-item__value">in/poovarasan-s-52366830a</span>
                </div>
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item"
              >
                <div className="contact-link-item__icon" aria-hidden="true">
                  <Github size={19} />
                </div>
                <div>
                  <span className="contact-link-item__label">GitHub</span>
                  <span className="contact-link-item__value">github.com/Poovarasan-2005</span>
                </div>
              </a>

              {PROFILE.links.isEmailConfigured ? (
                <a
                  href={`mailto:${PROFILE.links.emailPlaceholder}`}
                  className="contact-link-item"
                >
                  <div className="contact-link-item__icon" aria-hidden="true">
                    <Mail size={19} />
                  </div>
                  <div>
                    <span className="contact-link-item__label">Email</span>
                    <span className="contact-link-item__value">
                      {PROFILE.links.emailPlaceholder}
                    </span>
                  </div>
                </a>
              ) : (
                <div className="contact-link-item" role="note">
                  <div className="contact-link-item__icon" aria-hidden="true">
                    <Mail size={19} />
                  </div>
                  <div>
                    <span className="contact-link-item__label">Email (Editable Placeholder)</span>
                    <span className="contact-link-item__value">
                      {PROFILE.links.emailPlaceholder}
                    </span>
                  </div>
                </div>
              )}

              {PROFILE.links.phone && (
                <a
                  href={`tel:${PROFILE.links.phone.replace(/\s+/g, '')}`}
                  className="contact-link-item"
                >
                  <div className="contact-link-item__icon" aria-hidden="true">
                    <Phone size={19} />
                  </div>
                  <div>
                    <span className="contact-link-item__label">Phone</span>
                    <span className="contact-link-item__value">{PROFILE.links.phone}</span>
                  </div>
                </a>
              )}
            </div>

            {!PROFILE.links.isEmailConfigured && (
              <div className="placeholder-banner" role="note">
                <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                <span>
                  Email address above is a placeholder. Update{' '}
                  <code>links.emailPlaceholder</code> and set{' '}
                  <code>links.isEmailConfigured: true</code> in <code>src/data/portfolioData.js</code>.
                </span>
              </div>
            )}
          </div>

          <div className="glass-card contact-form-card">
            <h3 style={{ margin: '0 0 16px', fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
              Send a Message
            </h3>

            <form className="form-grid" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                  placeholder="Recruiter or colleague name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                />
                {errors.name && (
                  <p id="error-name" className="form-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                  placeholder="name@company.com"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                />
                {errors.email && (
                  <p id="error-email" className="form-error">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className={`form-input ${errors.subject ? 'form-input--error' : ''}`}
                  placeholder="Software Engineer Role / Collaboration"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                />
                {errors.subject && (
                  <p id="error-subject" className="form-error">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  className={`form-textarea ${errors.message ? 'form-input--error' : ''}`}
                  placeholder="Share details about the opportunity or inquiry..."
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <p id="error-message" className="form-error">
                    {errors.message}
                  </p>
                )}
              </div>

              <button type="submit" className="btn btn-primary">
                <Send size={17} />
                <span>Send Message</span>
              </button>

              {submittedData && (
                <div className="form-success" role="status">
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <div>
                    <strong>Message validated for {submittedData.name}.</strong>{' '}
                    {PROFILE.links.isEmailConfigured
                      ? 'Connect a form backend (e.g., Formspree or EmailJS) in Contact.jsx to deliver submissions automatically.'
                      : 'Note: Configure a form endpoint (Formspree / EmailJS) or your real email in portfolioData.js for live delivery.'}
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
