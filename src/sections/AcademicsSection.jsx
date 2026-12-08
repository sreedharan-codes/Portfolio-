import { useEffect, useRef } from 'react';
import { GraduationCap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACADEMICS_DATA } from '../data/academics';
import SplitText from '../components/SplitText';

gsap.registerPlugin(ScrollTrigger);

export default function AcademicsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.academics-anim', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { college, schoolMilestones } = ACADEMICS_DATA;

  return (
    <section
      id="academics"
      ref={sectionRef}
      className="portfolio-section academics-section"
      aria-labelledby="academics-heading"
    >
      <div className="section-header-bar academics-anim">
        <span className="hand-bracket-label">{ACADEMICS_DATA.bracketTag}</span>
        <span className="section-rule" aria-hidden="true" />
        <span className="section-index-num">03</span>
      </div>

      <div className="section-title-row">
        <SplitText
          as="h2"
          id="academics-heading"
          className="section-display-title"
          text={ACADEMICS_DATA.title}
          delay={34}
        />
        <span className="hand-bracket-label academics-anim">
          [ education &amp; milestones ]
        </span>
      </div>

      <div className="academics-dashboard">
        {/* Highlighted Current College Degree */}
        <article className="academics-college-card academics-anim">
          <div className="academics-card-top">
            <span className="tech-chip">{college.level}</span>
            <span className="academics-icon-badge" aria-hidden="true">
              <GraduationCap size={18} />
            </span>
          </div>

          <h3 className="academics-institution">{college.institution}</h3>
          <p className="academics-degree">{college.degree}</p>
          <p className="academics-dept">{college.department}</p>

          <div className="academics-college-footer">
            <div className="academics-meta-pill">
              <span className="hand-bracket-label">[ current year ]</span>
              <strong className="academics-year-val">{college.currentYear}</strong>
            </div>

            <div className="academics-cgpa-spotlight">
              <span className="hand-bracket-label">[ {college.cgpaLabel} ]</span>
              <strong className="academics-cgpa-big">{college.cgpa}</strong>
            </div>
          </div>
        </article>

        {/* Previous School Milestones */}
        <div className="academics-school-col">
          {schoolMilestones.map((item, idx) => (
            <article key={item.id} className="academics-school-card academics-anim">
              <div className="academics-school-left">
                <span className="hand-bracket-label">
                  [ milestone {String(idx + 1).padStart(2, '0')} ]
                </span>
                <h3 className="academics-school-stage">{item.stage}</h3>
                <p className="academics-school-name">{item.institution}</p>
              </div>
              <div className="academics-school-score">
                <span className="hand-bracket-label">[ {item.scoreLabel} ]</span>
                <strong className="academics-cgpa-med">{item.cgpa}</strong>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
