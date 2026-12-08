import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_DATA } from '../data/about';
import { scrollToTarget } from '../hooks/useLenisScroll';
import SplitText from '../components/SplitText';
import MagneticButton from '../components/MagneticButton';
import ArrowIcon from '../components/ArrowIcon';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.to('.hero-orbit-ring', {
        rotation: 360,
        svgOrigin: '210 210',
        duration: 28,
        repeat: -1,
        ease: 'none',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="portfolio-section hero-section"
      aria-labelledby="hero-headline"
    >
      <div className="hero-grid">
        <div className="hero-copy-col">
          <div className="hero-eyebrow-row hero-reveal">
            <span className="hero-name-badge">{HERO_DATA.name}</span>
            <span className="hand-bracket-label">[ {HERO_DATA.identity} ]</span>
          </div>

          <SplitText
            as="h2"
            id="hero-headline"
            className="hero-headline"
            text={HERO_DATA.headline}
            splitBy="words"
            delay={45}
          />

          <p className="hero-intro-copy hero-reveal">{HERO_DATA.intro}</p>

          <ul className="hero-pillars-row hero-reveal" aria-label="Core traits">
            {HERO_DATA.pillars.map((pillar) => (
              <li key={pillar} className="tech-chip">
                {pillar}
              </li>
            ))}
          </ul>

          <div className="hero-cta-row hero-reveal">
            <MagneticButton strength={0.22}>
              <button
                type="button"
                className="cta-pill cta-primary"
                onClick={() => scrollToTarget(HERO_DATA.primaryCta.targetId, -76)}
                data-cursor="WORK"
              >
                <span>{HERO_DATA.primaryCta.label}</span>
                <ArrowIcon width={20} height={11} />
              </button>
            </MagneticButton>

            <MagneticButton strength={0.22}>
              <button
                type="button"
                className="cta-pill cta-secondary"
                onClick={() => scrollToTarget(HERO_DATA.secondaryCta.targetId, -76)}
                data-cursor="HELLO"
              >
                <span>{HERO_DATA.secondaryCta.label}</span>
              </button>
            </MagneticButton>
          </div>
        </div>

        <div className="hero-visual-col hero-reveal" aria-hidden="true">
          <div className="hero-artifact-frame">
            <svg
              className="hero-geometric-svg"
              viewBox="0 0 420 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="24"
                y="24"
                width="372"
                height="372"
                rx="32"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="8 8"
                opacity="0.35"
              />
              <g className="hero-orbit-ring">
                <circle
                  cx="210"
                  cy="210"
                  r="138"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeDasharray="18 10"
                />
                <circle cx="210" cy="72" r="10" fill="currentColor" />
                <circle cx="348" cy="210" r="7" fill="currentColor" />
              </g>
              <circle
                cx="210"
                cy="210"
                r="82"
                fill="currentColor"
                opacity="0.14"
              />
              <path
                d="M150 210 C175 155, 245 155, 270 210 C245 265, 175 265, 150 210 Z"
                stroke="currentColor"
                strokeWidth="3.5"
              />
              <circle cx="210" cy="210" r="22" fill="currentColor" />
              <text
                x="44"
                y="62"
                fontFamily="Delicious Handrawn, cursive"
                fontSize="20"
                fill="currentColor"
                opacity="0.85"
              >
                [ curiosity + code ]
              </text>
              <text
                x="256"
                y="376"
                fontFamily="Barlow Semi Condensed, sans-serif"
                fontWeight="700"
                fontSize="22"
                fill="currentColor"
                opacity="0.7"
              >
                SREEDHARAN V A
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
