import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_MILESTONES } from '../data/portfolioSections';
import SplitText from '../components/SplitText';

gsap.registerPlugin(ScrollTrigger);

export default function JourneySection() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const [activeId, setActiveId] = useState(JOURNEY_MILESTONES[0].id);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.journey-timeline',
              start: 'top 76%',
              end: 'bottom 78%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.utils.toArray('.journey-node-card').forEach((card) => {
        gsap.from(card, {
          y: 26,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="portfolio-section journey-section"
      aria-labelledby="journey-heading"
    >
      <div className="section-header-bar">
        <span className="hand-bracket-label">[ personal timeline ]</span>
        <span className="section-rule" aria-hidden="true" />
        <span className="section-index-num">08</span>
      </div>

      <div className="section-title-row">
        <SplitText
          as="h2"
          id="journey-heading"
          className="section-display-title"
          text="My Journey So Far"
          delay={34}
        />
        <span className="hand-bracket-label">[ growing across code &amp; creativity ]</span>
      </div>

      <div className="journey-timeline">
        <div className="journey-spine-track" aria-hidden="true">
          <div ref={lineRef} className="journey-spine-fill" />
        </div>

        <ol className="journey-list">
          {JOURNEY_MILESTONES.map((milestone, idx) => {
            const isSelected = activeId === milestone.id;
            return (
              <li
                key={milestone.id}
                className={`journey-item ${idx % 2 === 1 ? 'is-right' : 'is-left'}`}
              >
                <span
                  className={`journey-dot ${isSelected ? 'is-active' : ''}`}
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setActiveId(milestone.id)}
                  className={`journey-node-card ${isSelected ? 'is-active' : ''}`}
                  aria-expanded={isSelected}
                >
                  <div className="journey-card-top">
                    <span className="hand-bracket-label">{milestone.phase}</span>
                    <span className="tech-chip">{milestone.tag}</span>
                  </div>
                  <h3 className="journey-card-title">{milestone.title}</h3>
                  <p className="journey-card-desc">{milestone.description}</p>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
