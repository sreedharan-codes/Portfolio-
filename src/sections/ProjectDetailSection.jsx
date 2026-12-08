import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ArrowIcon from '../components/ArrowIcon';
import SplitText from '../components/SplitText';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectDetailSection({ project }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.project-info-anim', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray('.project-gallery-frame').forEach((frame, idx) => {
        if (idx === 0) {
          gsap.from(frame, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        } else {
          gsap.from(frame, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: frame,
              start: 'top 88%',
              once: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <article ref={sectionRef} className="project-detail-page">
      <div className="project-split-layout">
        {/* Left Visual Stack */}
        <div className="project-gallery-col">
          {project.galleryImages.map((imgSrc, index) => (
            <figure
              key={`${project.slug}-img-${index}`}
              className={`project-gallery-frame ${
                index === 0 ? `is-hero-frame is-${project.heroAspect}` : 'is-square-frame'
              }`}
            >
              <img
                src={imgSrc}
                alt={`${project.name} artwork ${index + 1}`}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </figure>
          ))}
        </div>

        {/* Right Sticky Narrative & Metadata Column */}
        <aside className="project-meta-col">
          <div className="project-meta-sticky">
            <SplitText
              as="h1"
              className="project-detail-title"
              text={project.name}
              delay={28}
            />

            <div className="project-narrative">
              {project.paragraphs.map((p, idx) => (
                <p key={idx} className="project-narrative-p project-info-anim">
                  {p}
                </p>
              ))}
            </div>

            <div className="project-meta-divider project-info-anim" />

            <div className="project-meta-row project-info-anim">
              <span className="project-meta-label">Client</span>
              <span className="project-meta-value">{project.client}</span>
            </div>

            <div className="project-meta-divider project-info-anim" />

            <div className="project-meta-row project-info-anim">
              <span className="project-meta-label">Deliverables</span>
              <ul className="project-deliverables-list">
                {project.deliverables.map((item) => (
                  <li key={item} className="project-meta-value">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom Project Nav: KEEP LOOKING */}
      <nav className="project-next-nav" aria-label="Next Project">
        <div className="project-next-bar">
          <span className="keep-looking-label">KEEP LOOKING</span>
          <span className="keep-looking-rule" aria-hidden="true" />
          <Link to="/works" className="all-works-link">
            All works
          </Link>
        </div>

        <Link
          to={`/works/${project.nextSlug}`}
          className="next-project-card"
          aria-label={`Next project: ${project.nextName}`}
        >
          <img
            src={project.nextPreviewImage}
            alt={project.nextName}
            className="next-project-img"
            loading="lazy"
          />
          <span className="next-project-pill" aria-hidden="true">
            <ArrowIcon width={22} height={12.5} />
          </span>
        </Link>
      </nav>
    </article>
  );
}
