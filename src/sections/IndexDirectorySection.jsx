import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../data/projects';
import ArrowIcon from '../components/ArrowIcon';
import SplitText from '../components/SplitText';

gsap.registerPlugin(ScrollTrigger);

export default function IndexDirectorySection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.index-header-anim', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.work-row', {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.025,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="index-page" aria-labelledby="index-heading">
      <header className="index-hero-header">
        <div className="index-title-cluster index-header-anim">
          <span className="hand-bracket-label index-selected-mobile">[ selected ]</span>
          <SplitText
            as="h1"
            id="index-heading"
            className="display-heading"
            text="Index"
            delay={42}
          />
          <span className="hand-bracket-label index-selected-desktop">[ selected ]</span>
        </div>
      </header>

      <div className="index-table-wrap">
        <div className="index-table-head index-header-anim" aria-hidden="true">
          <div className="col-name">Name</div>
          <div className="col-meta-group">
            <div className="col-client">Client</div>
            <div className="col-spacer" />
            <div className="col-year">Year</div>
            <div className="col-arrow" />
          </div>
        </div>

        <ul className="index-rows-list">
          {PROJECTS.map((project) => (
            <li key={project.slug} className="work-row-item">
              <Link
                to={`/works/${project.slug}`}
                className="work-row"
                aria-label={`${project.name} — ${project.client}, ${project.year}`}
              >
                <span className="col-name row-name">{project.name}</span>
                <span className="col-meta-group">
                  <span className="col-client row-muted">{project.client}</span>
                  <span className="col-spacer" aria-hidden="true" />
                  <span className="col-year row-muted">{project.year}</span>
                  <span className="col-arrow row-arrow">
                    <ArrowIcon />
                  </span>
                </span>
                <span className="work-row-mobile-underline" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="index-bottom-space" aria-hidden="true" />
    </section>
  );
}
