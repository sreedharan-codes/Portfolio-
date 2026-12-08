import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, GitBranch } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_WORKS } from '../data/portfolioWorks';
import SplitText from '../components/SplitText';
import MagneticButton from '../components/MagneticButton';
import ArrowIcon from '../components/ArrowIcon';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ['All', 'Creative Frontend', 'UI/UX & Motion', 'Digital Art', 'Engineering'];

export default function WorksSection() {
  const sectionRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [repoNoticeId, setRepoNoticeId] = useState(null);

  const visibleWorks =
    selectedCategory === 'All'
      ? PORTFOLIO_WORKS
      : PORTFOLIO_WORKS.filter((w) => w.category === selectedCategory);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.works-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.works-showcase-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleGithubClick = (work) => {
    if (work.githubUrl) {
      window.open(work.githubUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setRepoNoticeId((prev) => (prev === work.id ? null : work.id));
  };

  return (
    <section
      id="works"
      ref={sectionRef}
      className="portfolio-section works-section"
      aria-labelledby="works-heading"
    >
      <div className="section-header-bar">
        <span className="hand-bracket-label">[ featured builds ]</span>
        <span className="section-rule" aria-hidden="true" />
        <span className="section-index-num">04</span>
      </div>

      <div className="section-title-row">
        <SplitText
          as="h2"
          id="works-heading"
          className="section-display-title"
          text="Things I've Built"
          delay={34}
        />

        <Link to="/works" className="section-inline-link" data-cursor="INDEX">
          <span>Full Studio Index (18)</span>
          <ArrowIcon width={18} height={10} />
        </Link>
      </div>

      <div className="filter-pill-row" role="tablist" aria-label="Filter projects by category">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat}
            onClick={() => setSelectedCategory(cat)}
            className={`filter-pill-btn ${selectedCategory === cat ? 'is-active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="works-showcase-grid">
        {visibleWorks.map((work) => (
          <article key={work.id} className="works-card">
            <Link
              to={work.liveUrl}
              className="works-thumb-link"
              data-cursor="OPEN"
              aria-label={`View ${work.title}`}
            >
              <img
                src={work.thumbnail}
                alt={work.title}
                className="works-thumb-img"
                loading="lazy"
              />
              <span className="works-category-tag">{work.category}</span>
            </Link>

            <div className="works-card-body">
              <div className="works-card-top">
                <h3 className="works-card-title">{work.title}</h3>
                {work.isPlaceholder && (
                  <span className="placeholder-pill">Placeholder</span>
                )}
              </div>

              <p className="works-card-desc">{work.description}</p>

              <ul className="works-tech-list" aria-label="Technologies used">
                {work.technologies.map((tech) => (
                  <li key={tech} className="tech-chip">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="works-card-actions">
                <MagneticButton strength={0.18}>
                  {work.isInternalDemo ? (
                    <Link to={work.liveUrl} className="work-action-btn is-primary">
                      <span>Live Demo</span>
                      <ExternalLink size={14} />
                    </Link>
                  ) : (
                    <a
                      href={work.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="work-action-btn is-primary"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </MagneticButton>

                <MagneticButton strength={0.18}>
                  <button
                    type="button"
                    onClick={() => handleGithubClick(work)}
                    className="work-action-btn is-secondary"
                  >
                    <GitBranch size={14} />
                    <span>GitHub Repo</span>
                  </button>
                </MagneticButton>
              </div>

              {repoNoticeId === work.id && (
                <p className="work-repo-notice" role="status">
                  Repository URL pending — add <code>githubUrl</code> in{' '}
                  <code>src/data/portfolioWorks.js</code>.
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
