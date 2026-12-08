import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_DATA } from '../data/about';
import img_4475 from '../assets/about/img_4475.jpg';
import img_9015 from '../assets/about/img_9015.jpg';
import SplitText from '../components/SplitText';
import AboutPortraitReveal from '../components/AboutPortraitReveal';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="portfolio-section about-section"
      aria-labelledby="about-heading"
    >
      <div className="section-header-bar about-reveal">
        <span className="hand-bracket-label">{ABOUT_DATA.bracketTag}</span>
        <span className="section-rule" aria-hidden="true" />
        <span className="section-index-num">02</span>
      </div>

      <div className="about-asymmetric-grid">
        {/* Layer 1 (top): img_4475 (natural portrait); Layer 2 (revealed inside liquid blob): img_9015 (halftone + red eye) */}
        <div className="about-visual-col about-reveal">
          <div className="about-collage-frame">
            <div className="about-stamp-badge">[ 01 / sreedharan v a ]</div>
            <AboutPortraitReveal
              topSrc={img_4475}
              revealSrc={img_9015}
              alt="Sreedharan V A portrait — move or drag cursor to reveal stylized layer"
            />
            <div className="about-photo-caption">
              <span className="hand-bracket-label">
                [ move or drag cursor across photo to reveal ]
              </span>
            </div>
          </div>

          <div className="about-facts-strip">
            {ABOUT_DATA.quickFacts.map((fact) => (
              <div key={fact.label} className="about-fact-pill">
                <span className="hand-bracket-label">[ {fact.label} ]</span>
                <span className="about-fact-val">{fact.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Expressive Biography Editorial Column */}
        <div className="about-content-col">
          <SplitText
            as="h2"
            id="about-heading"
            className="section-display-title"
            text={ABOUT_DATA.title}
            delay={34}
          />

          <p className="about-lead-copy about-reveal">{ABOUT_DATA.lead}</p>

          <div className="about-blocks-grid">
            {ABOUT_DATA.cards.map((card) => (
              <article key={card.bracket} className="about-editorial-block about-reveal">
                <span className="hand-bracket-label">{card.bracket}</span>
                <h3 className="about-card-title">{card.title}</h3>
                <p className="about-block-text">{card.text}</p>
              </article>
            ))}
          </div>

          <blockquote className="about-closing-quote about-reveal">
            <span className="hand-bracket-label">[ ethos ]</span>
            <p className="about-closing-text">{ABOUT_DATA.closingStatement}</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
