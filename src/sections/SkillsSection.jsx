import { useEffect, useMemo, useRef, useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILL_CATEGORIES } from '../data/skills';
import SplitText from '../components/SplitText';

gsap.registerPlugin(ScrollTrigger);

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const [activeCatId, setActiveCatId] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [selectedSkill, setSelectedSkill] = useState(SKILL_CATEGORIES[0].items[0]);

  const visibleSkills = useMemo(() => {
    if (activeCatId === 'all') {
      return SKILL_CATEGORIES.flatMap((cat) =>
        cat.items.map((item) => ({ ...item, categoryLabel: cat.label }))
      );
    }
    const cat = SKILL_CATEGORIES.find((c) => c.id === activeCatId);
    return cat
      ? cat.items.map((item) => ({ ...item, categoryLabel: cat.label }))
      : [];
  }, [activeCatId]);

  const activeCategoryObj =
    activeCatId === 'all'
      ? {
          bracket: '[ all disciplines ]',
          summary:
            'Every language, web skill, editing suite, tool, and AI workflow I use to learn and build.',
        }
      : SKILL_CATEGORIES.find((c) => c.id === activeCatId) || SKILL_CATEGORIES[0];

  const handleCategorySwitch = (id) => {
    setActiveCatId(id);
    if (id === 'all') {
      setSelectedSkill(SKILL_CATEGORIES[0].items[0]);
      return;
    }
    const found = SKILL_CATEGORIES.find((c) => c.id === id);
    if (found?.items?.[0]) {
      setSelectedSkill(found.items[0]);
    }
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.skills-anim', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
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

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="portfolio-section skills-section"
      aria-labelledby="skills-heading"
    >
      <div className="section-header-bar skills-anim">
        <span className="hand-bracket-label">[ skills &amp; stack ]</span>
        <span className="section-rule" aria-hidden="true" />
        <span className="section-index-num">05</span>
      </div>

      <div className="section-title-row">
        <SplitText
          as="h2"
          id="skills-heading"
          className="section-display-title"
          text="My Creative Toolkit"
          delay={34}
        />

        {/* Grid / List View Switcher */}
        <div className="skills-view-toggle skills-anim" role="group" aria-label="Display layout">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`view-toggle-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
            aria-pressed={viewMode === 'grid'}
          >
            <LayoutGrid size={15} />
            <span>Grid</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`view-toggle-btn ${viewMode === 'list' ? 'is-active' : ''}`}
            aria-pressed={viewMode === 'list'}
          >
            <List size={15} />
            <span>List</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="filter-pill-row skills-anim" role="tablist" aria-label="Skill categories">
        <button
          type="button"
          role="tab"
          aria-selected={activeCatId === 'all'}
          onClick={() => handleCategorySwitch('all')}
          className={`filter-pill-btn ${activeCatId === 'all' ? 'is-active' : ''}`}
        >
          All ({SKILL_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0)})
        </button>
        {SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={activeCatId === cat.id}
            onClick={() => handleCategorySwitch(cat.id)}
            className={`filter-pill-btn ${activeCatId === cat.id ? 'is-active' : ''}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="skills-stage-panel skills-anim" role="tabpanel">
        <div className="skills-stage-head">
          <span className="hand-bracket-label">{activeCategoryObj.bracket}</span>
          <p className="skills-stage-summary">{activeCategoryObj.summary}</p>
        </div>

        <div className={viewMode === 'grid' ? 'skills-cards-grid' : 'skills-cards-list'}>
          {visibleSkills.map((skill) => {
            const isSelected = selectedSkill?.name === skill.name;
            return (
              <button
                key={`${skill.categoryLabel}-${skill.name}`}
                type="button"
                onClick={() => setSelectedSkill(skill)}
                onMouseEnter={() => setSelectedSkill(skill)}
                className={`skill-card-item ${viewMode === 'list' ? 'is-list' : ''} ${
                  isSelected ? 'is-selected' : ''
                }`}
              >
                <div className="skill-card-main">
                  <span className="skill-card-name">{skill.name}</span>
                  <span className="skill-card-cat">{skill.categoryLabel}</span>
                </div>

                {skill.level && (
                  <span
                    className={`skill-level-badge ${
                      skill.level === 'Advanced' ? 'is-advanced' : 'is-intermediate'
                    }`}
                  >
                    {skill.level}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {selectedSkill && (
          <div className="skill-inspector-card">
            <div className="skill-inspector-label">
              <span className="hand-bracket-label">[ active tool ]</span>
              <strong className="skill-inspector-title">{selectedSkill.name}</strong>
              {selectedSkill.level && (
                <span
                  className={`skill-level-badge ${
                    selectedSkill.level === 'Advanced' ? 'is-advanced' : 'is-intermediate'
                  }`}
                >
                  {selectedSkill.level}
                </span>
              )}
            </div>
            <p className="skill-inspector-role">{selectedSkill.role}</p>
          </div>
        )}
      </div>
    </section>
  );
}
