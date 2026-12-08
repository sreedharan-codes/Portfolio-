import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { STUDIO_DATA } from '../data/studio';
import SplitText from '../components/SplitText';

export default function StudioIntroSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.studio-anim-item', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="studio-page" aria-labelledby="studio-heading">
      <div className="studio-hero-title-wrap">
        <div className="studio-title-spacer" aria-hidden="true" />
        <div className="studio-title-slot">
          <SplitText
            as="h1"
            id="studio-heading"
            className="display-heading"
            text={STUDIO_DATA.title}
            delay={42}
          />
        </div>
        <div className="studio-swatch-spacer" aria-hidden="true" />
      </div>

      <div className="studio-intro-row">
        <div className="studio-intro-copy">
          <div className="studio-intro-measure">
            {STUDIO_DATA.introParagraphs.map((para, idx) => (
              <p key={idx} className="studio-body-text studio-anim-item">
                {para}
              </p>
            ))}
          </div>
        </div>

        <div className="studio-sidebar-details">
          <div className="studio-detail-col studio-anim-item">
            <h2 className="hand-bracket-label">[ Deliverables ]</h2>
            <ul className="studio-detail-list">
              {STUDIO_DATA.deliverables.map((item) => (
                <li key={item} className="studio-list-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="studio-detail-col studio-anim-item">
            <h2 className="hand-bracket-label">[ Partners &amp; Clients ]</h2>
            <ul className="studio-detail-list">
              {STUDIO_DATA.clients.map((client) => (
                <li key={client} className="studio-list-item">
                  {client}
                </li>
              ))}
            </ul>
          </div>

          <div className="studio-detail-col studio-detail-contact studio-anim-item">
            <h2 className="hand-bracket-label">[ contact ]</h2>
            <div className="studio-detail-list">
              {STUDIO_DATA.contact.map((line) => (
                <p key={line} className="studio-list-item">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
        <div className="studio-swatch-spacer" aria-hidden="true" />
      </div>
    </section>
  );
}
