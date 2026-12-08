import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { useTheme } from '../hooks/useTheme';
import { scrollToTarget } from '../hooks/useLenisScroll';
import { NAV_SECTIONS } from '../data/about';
import SwatchIcon from './SwatchIcon';
import MagneticButton from './MagneticButton';

function StaggerLabel({ text }) {
  return (
    <span className="stagger-label" aria-hidden="true">
      {Array.from(text).map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          className="stagger-char"
          style={{ '--char-index': idx }}
        >
          <span className="stagger-char-primary">
            {char === ' ' ? '\u00A0' : char}
          </span>
          <span className="stagger-char-clone">
            {char === ' ' ? '\u00A0' : char}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function Navbar() {
  const { currentTheme, cycleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef(null);

  const isHomeRoute = location.pathname === '/';

  // Track active section while scrolling on Home
  useEffect(() => {
    if (!isHomeRoute) {
      if (location.pathname.startsWith('/works')) setActiveId('works');
      else if (location.pathname === '/archive') setActiveId('playground');
      else setActiveId('');
      return undefined;
    }

    const trackedIds = [
      'landing',
      'hero',
      'about',
      'academics',
      'works',
      'skills',
      'playground',
      'beyond-coding',
      'journey',
      'exploring',
      'achievements',
      'personality',
      'contact',
    ];

    const handleScrollSpy = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.34;
      let current = 'home';

      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        if (scrollMarker >= top) {
          if (id === 'landing' || id === 'hero') current = 'home';
          else if (id === 'personality') current = 'achievements';
          else current = id;
        }
      }
      setActiveId(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [isHomeRoute, location.pathname]);

  // Animate mobile menu drawer opening/closing with GSAP
  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (mobileOpen) {
      drawer.style.display = 'flex';
      if (prefersReduced) {
        drawer.style.opacity = '1';
        return;
      }
      gsap.fromTo(
        drawer,
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.32, ease: 'power3.out' }
      );
      gsap.fromTo(
        drawer.querySelectorAll('.mobile-nav-item'),
        { opacity: 0, x: -14 },
        { opacity: 1, x: 0, duration: 0.35, stagger: 0.03, ease: 'power2.out' }
      );
    } else if (drawer.style.display === 'flex') {
      if (prefersReduced) {
        drawer.style.display = 'none';
        return;
      }
      gsap.to(drawer, {
        opacity: 0,
        y: -12,
        duration: 0.22,
        ease: 'power2.in',
        onComplete: () => {
          if (drawer) drawer.style.display = 'none';
        },
      });
    }
  }, [mobileOpen]);

  // Close mobile drawer on route change or Escape key
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (section) => {
    setMobileOpen(false);
    if (isHomeRoute) {
      scrollToTarget(section.targetId, -76);
      return;
    }
    navigate(`/#${section.targetId}`);
  };

  const handleBrandClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    if (isHomeRoute) {
      scrollToTarget('top');
    } else {
      navigate('/');
    }
  };

  return (
    <header className="site-nav" role="banner">
      <nav className="nav-row" aria-label="Primary Navigation">
        {/* Wordmark Pill */}
        <a
          href={`${import.meta.env.BASE_URL}#landing`}
          onClick={handleBrandClick}
          className="nav-pill nav-wordmark-pill"
          aria-label="Sreedharan Home"
        >
          <span className="wordmark-brand">SREEDHARAN</span>
          <span className="wordmark-year">©2026</span>
        </a>

        {/* Desktop 10-Tab Pill Bar */}
        <div className="nav-desktop-strip" role="menubar" aria-label="Portfolio sections">
          {NAV_SECTIONS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                onClick={() => handleNavClick(item)}
                className={`nav-strip-btn ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                <StaggerLabel text={item.label} />
              </button>
            );
          })}
        </div>

        {/* Mobile/Tablet Menu Toggle Pill + Color Swatch */}
        <div className="nav-actions-right">
          <button
            type="button"
            className="nav-pill nav-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>

          <MagneticButton strength={0.28}>
            <button
              type="button"
              className="nav-swatch-btn"
              onClick={cycleTheme}
              aria-label={`Switch palette (current: ${currentTheme.name})`}
              title={`Palette: ${currentTheme.name} — Click to rotate`}
            >
              <SwatchIcon />
            </button>
          </MagneticButton>
        </div>
      </nav>

      {/* Animated Mobile/Tablet Drawer */}
      <div
        ref={drawerRef}
        id="mobile-nav-drawer"
        className="mobile-nav-drawer"
        style={{ display: 'none' }}
        aria-label="Mobile Navigation"
      >
        <div className="mobile-nav-grid">
          {NAV_SECTIONS.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`mobile-nav-item ${isActive ? 'is-active' : ''}`}
              >
                <span className="mobile-nav-num">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="mobile-nav-text">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
