import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPLORING_INTRO, EXPLORING_TOPICS } from '../data/portfolioSections';
import SplitText from '../components/SplitText';

gsap.registerPlugin(ScrollTrigger);

export default function ExploringSection() {
  const sectionRef = useRef(null);
  const [focusedId, setFocusedId] = useState(EXPLORING_TOPICS[0].id);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.exploring-card', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.exploring-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="exploring"
      ref={sectionRef}
      className="portfolio-section exploring-section"
      aria-labelledby="exploring-heading"
    >
      <div className="section-header-bar">
        <span className="hand-bracket-label">[ currently exploring ]</span>
        <span className="section-rule" aria-hidden="true" />
        <span className="section-index-num">09</span>
      </div>

      <div className="section-title-row">
        <SplitText
          as="h2"
          id="exploring-heading"
          className="section-display-title"
          text="What's Cooking?"
          delay={34}
        />
        <span className="hand-bracket-label">[ easy to update in portfolioSections.js ]</span>
      </div>

      <div className="exploring-intro-box">
        {EXPLORING_INTRO.map((line, i) => (
          <p
            key={i}
            className={i === 0 ? 'exploring-intro-lead' : 'exploring-intro-copy'}
          >
            {line}
          </p>
        ))}
      </div>

      <div className="exploring-grid">
        {EXPLORING_TOPICS.map((topic, idx) => {
          const isFocused = focusedId === topic.id;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => setFocusedId(topic.id)}
              onMouseEnter={() => setFocusedId(topic.id)}
              className={`exploring-card ${isFocused ? 'is-focused' : ''}`}
              aria-pressed={isFocused}
            >
              <div className="exploring-card-top">
                <span className="hand-bracket-label">
                  [ {String(idx + 1).padStart(2, '0')} ]
                </span>
                <span className="exploring-status-pill">{topic.status}</span>
              </div>
              <h3 className="exploring-card-title">{topic.title}</h3>
              <p className="exploring-card-focus">{topic.focus}</p>
              <p className="exploring-card-note">{topic.note}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
