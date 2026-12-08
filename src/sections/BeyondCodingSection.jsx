import { useEffect, useRef, useState } from 'react';
import { Camera, Film, Gamepad2, Layers, Palette, Sparkles, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BEYOND_CODING_CATEGORIES,
  BEYOND_CODING_ITEMS,
} from '../data/portfolioSections';
import SplitText from '../components/SplitText';

gsap.registerPlugin(ScrollTrigger);

function getCategoryIcon(category) {
  switch (category) {
    case 'Video Editing':
      return <Film size={28} />;
    case 'Digital Art':
      return <Palette size={28} />;
    case 'UI/UX Design':
      return <Layers size={28} />;
    case 'Visual Storytelling':
      return <Sparkles size={28} />;
    case 'Gaming':
      return <Gamepad2 size={28} />;
    case 'Photography':
      return <Camera size={28} />;
    default:
      return <Sparkles size={28} />;
  }
}

export default function BeyondCodingSection() {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const items =
    activeFilter === 'All'
      ? BEYOND_CODING_ITEMS
      : BEYOND_CODING_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.beyond-tile', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.beyond-gallery-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!lightboxItem) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  return (
    <section
      id="beyond-coding"
      ref={sectionRef}
      className="portfolio-section beyond-section"
      aria-labelledby="beyond-heading"
    >
      <div className="section-header-bar">
        <span className="hand-bracket-label">[ beyond coding ]</span>
        <span className="section-rule" aria-hidden="true" />
        <span className="section-index-num">07</span>
      </div>

      <div className="section-title-row">
        <SplitText
          as="h2"
          id="beyond-heading"
          className="section-display-title"
          text="More Than Just Code"
          delay={34}
        />
        <span className="hand-bracket-label">
          [ ready for your own images &amp; videos in portfolioSections.js ]
        </span>
      </div>

      <div className="filter-pill-row" role="tablist" aria-label="Filter creative interests">
        {BEYOND_CODING_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeFilter === cat}
            onClick={() => setActiveFilter(cat)}
            className={`filter-pill-btn ${activeFilter === cat ? 'is-active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="beyond-gallery-grid">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxItem(item)}
            className="beyond-tile"
            data-cursor="OPEN"
            aria-label={`Inspect ${item.title} (${item.category})`}
          >
            <div className="beyond-media-box">
              {item.mediaType === 'video' && item.src ? (
                <video src={item.src} muted loop playsInline className="beyond-media" />
              ) : item.mediaType === 'image' && item.src ? (
                <img
                  src={item.src}
                  alt={item.title}
                  className="beyond-media"
                  loading="lazy"
                />
              ) : (
                <div className="beyond-placeholder-canvas">
                  <div className="beyond-placeholder-icon">
                    {getCategoryIcon(item.category)}
                  </div>
                  <span className="hand-bracket-label">[ empty media slot ]</span>
                </div>
              )}
              <span className="works-category-tag">{item.category}</span>
            </div>

            <div className="beyond-tile-meta">
              <h3 className="beyond-tile-title">{item.title}</h3>
              <p className="beyond-tile-caption">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {lightboxItem && (
        <div
          className="beyond-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="beyond-lightbox-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={() => setLightboxItem(null)}
              aria-label="Close preview"
            >
              <X size={18} />
            </button>

            <div className="lightbox-media-wrap">
              {lightboxItem.mediaType === 'video' && lightboxItem.src ? (
                <video src={lightboxItem.src} controls autoPlay className="lightbox-media" />
              ) : lightboxItem.mediaType === 'image' && lightboxItem.src ? (
                <img src={lightboxItem.src} alt={lightboxItem.title} className="lightbox-media" />
              ) : (
                <div className="beyond-placeholder-canvas is-modal">
                  <div className="beyond-placeholder-icon">
                    {getCategoryIcon(lightboxItem.category)}
                  </div>
                  <p className="lightbox-empty-note">
                    Drop your own image or video file into{' '}
                    <code>src/data/portfolioSections.js</code> (<code>BEYOND_CODING_ITEMS</code>)
                    to showcase it here.
                  </p>
                </div>
              )}
            </div>

            <div className="lightbox-info">
              <span className="hand-bracket-label">[ {lightboxItem.category} ]</span>
              <h3 className="lightbox-title">{lightboxItem.title}</h3>
              <p className="lightbox-caption">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
