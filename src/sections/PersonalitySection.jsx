import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PERSONALITY_DATA } from '../data/about';
import SplitText from '../components/SplitText';

gsap.registerPlugin(ScrollTrigger);

export default function PersonalitySection() {
  const sectionRef = useRef(null);
  const [activeId, setActiveId] = useState(PERSONALITY_DATA.traits[0].id);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.personality-sticker', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.personality-board',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="personality"
      ref={sectionRef}
      className="portfolio-section personality-section"
      aria-labelledby="personality-heading"
    >
      <div className="section-header-bar">
        <span className="hand-bracket-label">{PERSONALITY_DATA.bracketTag}</span>
        <span className="section-rule" aria-hidden="true" />
        <span className="section-index-num">11</span>
      </div>

      <div className="section-title-row">
        <SplitText
          as="h2"
          id="personality-heading"
          className="section-display-title"
          text={PERSONALITY_DATA.title}
          delay={32}
        />
        <span className="hand-bracket-label">[ click or hover any note ]</span>
      </div>

      <div className="personality-board">
        {PERSONALITY_DATA.traits.map((trait) => {
          const isActive = activeId === trait.id;
          return (
            <button
              key={trait.id}
              type="button"
              onClick={() => setActiveId(trait.id)}
              onMouseEnter={() => setActiveId(trait.id)}
              className={`personality-sticker ${isActive ? 'is-active' : ''}`}
              style={{ '--sticker-tilt': trait.tilt }}
              aria-pressed={isActive}
            >
              <span className="personality-code">{trait.code}</span>
              <span className="personality-text">{trait.text}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
