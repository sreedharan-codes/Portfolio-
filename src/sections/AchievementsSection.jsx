import { useEffect, useRef, useState } from 'react';
import { Award } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ACHIEVEMENT_CATEGORIES,
  ACHIEVEMENTS_LIST,
} from '../data/portfolioSections';
import SplitText from '../components/SplitText';

gsap.registerPlugin(ScrollTrigger);

export default function AchievementsSection() {
  const sectionRef = useRef(null);
  const [selectedCat, setSelectedCat] = useState('All');

  const items =
    selectedCat === 'All'
      ? ACHIEVEMENTS_LIST
      : ACHIEVEMENTS_LIST.filter((a) => a.category === selectedCat);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.achievement-card', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.achievements-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="portfolio-section achievements-section"
      aria-labelledby="achievements-heading"
    >
      <div className="section-header-bar">
        <span className="hand-bracket-label">[ achievements ]</span>
        <span className="section-rule" aria-hidden="true" />
        <span className="section-index-num">10</span>
      </div>

      <div className="section-title-row">
        <SplitText
          as="h2"
          id="achievements-heading"
          className="section-display-title"
          text="Milestones & Recognition"
          delay={32}
        />
        <span className="hand-bracket-label">
          [ clearly labelled placeholders — replace with real achievements ]
        </span>
      </div>

      <div className="filter-pill-row" role="tablist" aria-label="Filter achievements">
        {ACHIEVEMENT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={selectedCat === cat}
            onClick={() => setSelectedCat(cat)}
            className={`filter-pill-btn ${selectedCat === cat ? 'is-active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="achievements-grid">
        {items.map((item) => (
          <article key={item.id} className="achievement-card">
            <div className="achievement-card-top">
              <span className="tech-chip">{item.category}</span>
              <span className="achievement-icon-wrap" aria-hidden="true">
                <Award size={16} />
              </span>
            </div>
            <span className="hand-bracket-label">{item.date}</span>
            <h3 className="achievement-title">{item.title}</h3>
            <p className="achievement-issuer">{item.issuer}</p>
            <p className="achievement-summary">{item.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
