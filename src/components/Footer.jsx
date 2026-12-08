import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { CONTACT_INFO, FOOTER_DATA, NAV_SECTIONS } from '../data/about';
import { scrollToTarget } from '../hooks/useLenisScroll';
import MagneticButton from './MagneticButton';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (targetId) => {
    if (location.pathname === '/') {
      scrollToTarget(targetId, -76);
    } else {
      navigate(`/#${targetId}`);
    }
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-top-rule" aria-hidden="true" />

      <div className="footer-grid">
        <div className="footer-brand-col">
          <div className="footer-brand-row">
            <span className="footer-brand-name">{FOOTER_DATA.brand}</span>
            <span className="hand-bracket-label">©2026</span>
          </div>
          <p className="footer-closing-note">{FOOTER_DATA.tagline}</p>
        </div>

        <div className="footer-links-col">
          <span className="hand-bracket-label">[ navigation ]</span>
          <ul className="footer-nav-list">
            {NAV_SECTIONS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="footer-nav-btn"
                  onClick={() => handleLinkClick(item.targetId)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-social-col">
          <span className="hand-bracket-label">[ elsewhere ]</span>
          <ul className="footer-social-list">
            <li>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="footer-social-link"
              >
                {CONTACT_INFO.email}
              </a>
            </li>
            {CONTACT_INFO.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-link"
                >
                  {s.label} — {s.handle}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-top-action">
          <MagneticButton strength={0.25}>
            <button
              type="button"
              className="back-to-top-pill"
              onClick={() => scrollToTarget('top')}
              aria-label="Back to top"
              data-cursor="TOP"
            >
              <span>Back to Top</span>
              <ArrowUp size={16} />
            </button>
          </MagneticButton>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <span>{FOOTER_DATA.copyright}</span>
        <span className="hand-bracket-label">
          [ Learning Everything. Building Anything. ]
        </span>
      </div>
    </footer>
  );
}
