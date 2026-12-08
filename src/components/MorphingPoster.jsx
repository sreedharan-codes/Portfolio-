import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const DESKTOP_LETTERS = ['S', 'R', 'E', 'E', 'D', 'H', 'A', 'R', 'A', 'N'];
const MOBILE_LETTERS = ['S', 'R', 'E', 'E'];

const BASE_H = 163.006;

/**
 * Generates condensed glyph paths where the entire upper half, bowls,
 * crossbars, and middle bridges remain 100% fixed while only the lower
 * stems/legs/hooks extend downward by `delta`.
 */
function getGlyphPath(letter, delta) {
  const H = BASE_H + delta;

  switch (letter) {
    case 'I':
      return {
        width: 23.286,
        height: H,
        d: `M 0 0 H 23.286 V ${H} H 0 Z`,
      };

    case 'S':
      return {
        width: 69.86,
        height: H,
        d: `M 35.05 0 C 44.66 0 52.82 3.44 59.54 10.32 C 66.42 17.05 69.86 25.29 69.86 35.05 L 69.86 45.61 L 46.58 45.61 L 46.58 35.05 C 46.58 31.69 45.46 28.89 43.22 26.65 C 40.98 24.41 38.26 23.29 35.05 23.29 C 31.69 23.29 28.89 24.41 26.65 26.65 C 24.41 28.89 23.29 31.69 23.29 35.05 L 23.29 46.57 C 23.29 49.77 24.41 52.49 26.65 54.74 C 29.05 57.14 31.85 58.34 35.05 58.34 C 44.66 58.34 52.82 61.7 59.54 68.42 C 66.42 75.3 69.86 83.54 69.86 93.15 L 69.86 ${128.2 + delta} C 69.86 ${137.8 + delta} 66.42 ${146.04 + delta} 59.54 ${152.92 + delta} C 52.82 ${159.648 + delta} 44.66 ${163.01 + delta} 35.05 ${163.01 + delta} C 25.29 ${163.01 + delta} 17.05 ${159.648 + delta} 10.33 ${152.92 + delta} C 3.44 ${146.04 + delta} 0 ${137.8 + delta} 0 ${128.2 + delta} L 0 ${104.91 + delta} L 23.29 ${104.91 + delta} L 23.29 ${128.2 + delta} C 23.29 ${131.4 + delta} 24.41 ${134.12 + delta} 26.65 ${136.36 + delta} C 29.05 ${138.76 + delta} 31.85 ${139.96 + delta} 35.05 ${139.96 + delta} C 38.1 ${139.96 + delta} 40.82 ${138.76 + delta} 43.22 ${136.36 + delta} C 45.46 ${134.12 + delta} 46.58 ${131.4 + delta} 46.58 ${128.2 + delta} L 46.58 93.15 C 46.58 89.95 45.46 87.22 43.22 84.98 C 40.82 82.58 38.1 81.38 35.05 81.38 C 25.29 81.38 17.05 78.02 10.33 71.3 C 3.44 64.74 0 56.5 0 46.57 L 0 35.05 C 0 25.29 3.44 17.05 10.33 10.32 C 16.89 3.44 25.13 0 35.05 0 Z`,
      };

    case 'A':
      return {
        width: 69.86,
        height: H,
        d: `M 35.05 0 C 44.65 0 52.81 3.44 59.54 10.32 C 66.42 17.05 69.86 25.29 69.86 35.05 L 69.86 ${H} L 46.57 ${H} L 46.57 128.2 L 23.29 128.2 L 23.29 ${H} L 0 ${H} L 0 35.05 C 0 25.29 3.44 17.05 10.32 10.32 C 16.89 3.44 25.13 0 35.05 0 Z M 23.29 104.91 L 46.57 104.91 L 46.57 35.05 C 46.57 31.69 45.45 28.89 43.21 26.65 C 40.97 24.41 38.25 23.29 35.05 23.29 C 31.69 23.29 28.89 24.41 26.65 26.65 C 24.41 28.89 23.29 31.69 23.29 35.05 Z`,
        fillRule: 'evenodd',
      };

    case 'D':
      return {
        width: 69.86,
        height: H,
        d: `M 0 0 H 35.05 C 54.65 0 69.86 12.2 69.86 35.05 V ${128.2 + delta} C 69.86 ${151.05 + delta} 54.65 ${H} 35.05 ${H} H 0 Z M 23.29 23.29 V ${139.72 + delta} H 35.05 C 42.2 ${139.72 + delta} 46.57 ${135.4 + delta} 46.57 ${128.2 + delta} V 35.05 C 46.57 27.6 42.2 23.29 35.05 23.29 Z`,
        fillRule: 'evenodd',
      };

    case 'R':
      return {
        width: 69.86,
        height: H,
        d: `M 0 0 H 35.05 C 54.65 0 69.86 12.2 69.86 35.05 V 63.5 C 69.86 78.2 62.5 86.5 52.8 89.8 C 63.2 93.4 69.86 102.5 69.86 117.5 V ${H} H 46.57 V 115 C 46.57 101 41.2 94.8 31.8 94.8 H 23.29 V ${H} H 0 Z M 23.29 23.29 V 72.5 H 35.05 C 42.2 72.5 46.57 68.1 46.57 59.5 V 35.05 C 46.57 27.6 42.2 23.29 35.05 23.29 Z`,
        fillRule: 'evenodd',
      };

    case 'E':
      return {
        width: 69.86,
        height: H,
        d: `M 0 0 H 69.86 V 23.29 H 23.29 V 71 H 60.5 V 94.29 H 23.29 V ${139.72 + delta} H 69.86 V ${H} H 0 Z`,
      };

    case 'H':
      return {
        width: 69.86,
        height: H,
        d: `M 0 0 H 23.29 V 71 H 46.57 V 0 H 69.86 V ${H} H 46.57 V 94.29 H 23.29 V ${H} H 0 Z`,
      };

    case 'N':
      return {
        width: 69.86,
        height: H,
        d: `M 0 0 H 23.29 L 46.57 86 V 0 H 69.86 V ${H} H 46.57 V 124 L 23.29 44 V ${H} H 0 Z`,
      };

    default:
      return { width: 69.86, height: H, d: '' };
  }
}

export default function MorphingPoster() {
  const containerRef = useRef(null);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 1024 : false
  );
  const [deltas, setDeltas] = useState(() => Array(10).fill(0));
  const restDeltaRef = useRef(0);
  const maxDeltaRef = useRef(145);
  const targetDeltasRef = useRef(Array(10).fill(0));
  const currentDeltasRef = useRef(Array(10).fill(0));

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1024px)');
    const handleResize = () => setIsCompact(mq.matches);
    handleResize();
    mq.addEventListener('change', handleResize);
    return () => mq.removeEventListener('change', handleResize);
  }, []);

  const letters = isCompact ? MOBILE_LETTERS : DESKTOP_LETTERS;

  useEffect(() => {
    const measureRange = () => {
      const container = containerRef.current;
      if (!container) return;
      const slot = container.querySelector('.poster-letter-slot:not(.is-narrow)');
      if (!slot) return;

      const styles = getComputedStyle(container);
      const padTop = parseFloat(styles.paddingTop) || 0;
      const padBot = parseFloat(styles.paddingBottom) || 0;
      const innerH = container.clientHeight - padTop - padBot;
      const slotW = slot.getBoundingClientRect().width || 135;

      // Ensure resting height always fills ~60% of the stage height even on 1080p screens,
      // while max stretch reaches 100% of the stage height
      const restVbH = (innerH * 0.6) * (69.86 / slotW);
      const maxVbH = innerH * (69.86 / slotW);

      const nextRest = Math.max(0, restVbH - BASE_H);
      const nextMax = Math.max(nextRest + 24, maxVbH - BASE_H);

      restDeltaRef.current = nextRest;
      maxDeltaRef.current = nextMax;

      const restArr = Array(10).fill(nextRest);
      targetDeltasRef.current = restArr;
      currentDeltasRef.current = [...restArr];
      setDeltas(restArr);
    };

    measureRange();
    window.addEventListener('resize', measureRange);
    return () => window.removeEventListener('resize', measureRange);
  }, [letters.length]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.poster-letter-slot', {
        y: -28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.04,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isCompact]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    let rafId = null;

    const animate = () => {
      let needsUpdate = false;
      const next = currentDeltasRef.current.map((cur, i) => {
        const target = targetDeltasRef.current[i] ?? restDeltaRef.current;
        const diff = target - cur;
        if (Math.abs(diff) > 0.08) {
          needsUpdate = true;
          return cur + diff * 0.14;
        }
        return target;
      });
      currentDeltasRef.current = next;
      if (needsUpdate) {
        setDeltas([...next]);
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    const handlePointerMove = (e) => {
      const container = containerRef.current;
      if (!container) return;
      const rectContainer = container.getBoundingClientRect();

      if (e.clientY > rectContainer.bottom + 80) {
        targetDeltasRef.current = Array(10).fill(restDeltaRef.current);
        return;
      }

      const children = Array.from(container.querySelectorAll('.poster-letter-slot'));
      const slotW = children[0]?.getBoundingClientRect().width || 135;
      const plateauRadius = slotW * 0.65;
      const falloffSpan = slotW * 2.75;
      const restDelta = restDeltaRef.current;
      const span = maxDeltaRef.current - restDelta;

      targetDeltasRef.current = targetDeltasRef.current.map((_, idx) => {
        const el = children[idx];
        if (!el) return restDelta;
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const dist = Math.abs(e.clientX - centerX);

        if (dist <= plateauRadius) return restDelta + span;
        const t = Math.min(1, (dist - plateauRadius) / falloffSpan);
        const influence = 0.5 * (1 + Math.cos(Math.PI * t));
        return restDelta + influence * span;
      });
    };

    const handlePointerLeave = () => {
      targetDeltasRef.current = Array(10).fill(restDeltaRef.current);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [letters.length]);

  return (
    <div ref={containerRef} className="poster-morph-grid" aria-label="SREEDHARAN">
      {letters.map((letter, idx) => {
        const delta = deltas[idx] ?? restDeltaRef.current;
        const glyph = getGlyphPath(letter, delta);

        return (
          <div
            key={`${letter}-${idx}`}
            className={`poster-letter-slot ${letter === 'I' ? 'is-narrow' : ''}`}
          >
            <svg
              className="poster-letter-svg"
              viewBox={`0 0 ${glyph.width} ${glyph.height.toFixed(3)}`}
              preserveAspectRatio="xMidYMin meet"
              width="100%"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d={glyph.d}
                fill="currentColor"
                fillRule={glyph.fillRule || 'nonzero'}
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
}
