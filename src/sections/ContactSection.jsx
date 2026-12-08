import { useEffect, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, Send } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTACT_INFO } from '../data/about';
import SplitText from '../components/SplitText';
import MagneticButton from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const sectionRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [validatedPayload, setValidatedPayload] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const validate = (values) => {
    const next = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_RE.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedPayload(null);
      return;
    }

    setErrors({});
    setValidatedPayload({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const mailtoHref = validatedPayload
    ? `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
        `Portfolio inquiry from ${validatedPayload.name}`
      )}&body=${encodeURIComponent(
        `${validatedPayload.message}\n\nReply to: ${validatedPayload.email}`
      )}`
    : `mailto:${CONTACT_INFO.email}`;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="portfolio-section contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="section-header-bar contact-reveal">
        <span className="hand-bracket-label">[ contact ]</span>
        <span className="section-rule" aria-hidden="true" />
        <span className="section-index-num">12</span>
      </div>

      <div className="contact-split-grid">
        {/* Left Channels Column */}
        <div className="contact-info-col contact-reveal">
          <SplitText
            as="h2"
            id="contact-heading"
            className="section-display-title"
            text={CONTACT_INFO.sectionTitle}
            delay={34}
          />
          <p className="contact-lead-copy">{CONTACT_INFO.headline}</p>

          <div className="contact-channels-box">
            <div className="contact-email-row">
              <div>
                <span className="hand-bracket-label">[ email ]</span>
                <p className="contact-email-value">{CONTACT_INFO.email}</p>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="contact-copy-btn"
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="contact-socials-list">
              {CONTACT_INFO.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-row"
                >
                  <span className="contact-social-name">{s.label}</span>
                  <span className="contact-social-handle">{s.handle}</span>
                  <ExternalLink size={14} />
                </a>
              ))}
            </div>
            <p className="contact-placeholder-hint">
              [ Placeholder contact details — update in <code>src/data/about.js</code> ]
            </p>
          </div>
        </div>

        {/* Right Validated Contact Form */}
        <div className="contact-form-col contact-reveal">
          <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
            <div className="form-field-group">
              <label htmlFor="contact-name" className="form-label">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={form.name}
                onChange={handleChange('name')}
                placeholder="Your name"
                className={`form-input ${errors.name ? 'has-error' : ''}`}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'err-name' : undefined}
              />
              {errors.name && (
                <span id="err-name" className="form-error-msg" role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="form-field-group">
              <label htmlFor="contact-email" className="form-label">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={handleChange('email')}
                placeholder="you@example.com"
                className={`form-input ${errors.email ? 'has-error' : ''}`}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'err-email' : undefined}
              />
              {errors.email && (
                <span id="err-email" className="form-error-msg" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-field-group">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={handleChange('message')}
                placeholder="Tell me about your idea, project, or collaboration..."
                className={`form-input form-textarea ${errors.message ? 'has-error' : ''}`}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'err-message' : undefined}
              />
              {errors.message && (
                <span id="err-message" className="form-error-msg" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <div className="form-submit-row">
              <MagneticButton strength={0.2}>
                <button type="submit" className="cta-pill cta-primary">
                  <span>Validate &amp; Prepare Message</span>
                  <Send size={15} />
                </button>
              </MagneticButton>
            </div>

            {validatedPayload && (
              <div className="form-status-notice" role="status">
                <p>
                  <strong>Form validated!</strong> No backend email service is
                  configured yet, so this message has not been sent automatically.
                </p>
                <a href={mailtoHref} className="form-mailto-link">
                  <span>Open prefilled draft in your email app</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
