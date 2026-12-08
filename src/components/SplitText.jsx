import { Fragment, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * React Bits-style GSAP SplitText entrance component (word-grouped char/word split
 * so headings never wrap mid-word or orphan punctuation).
 */
export default function SplitText({
  text,
  as: Tag = 'h1',
  className = '',
  id,
  delay = 35,
  duration = 0.6,
  yOffset = 22,
  splitBy = 'chars',
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    const targets = el.querySelectorAll('.split-unit');
    if (!targets.length) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y: yOffset,
        opacity: 0,
        duration,
        stagger: delay / 1000,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [text, delay, duration, yOffset, splitBy]);

  const words = text.split(' ');

  return (
    <Tag ref={containerRef} id={id} className={`split-text-root ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="split-text-visual">
        {splitBy === 'words'
          ? words.map((word, wIdx) => (
              <Fragment key={`w-${wIdx}`}>
                <span className="split-unit-wrap">
                  <span className="split-unit">{word}</span>
                </span>
                {wIdx < words.length - 1 ? ' ' : ''}
              </Fragment>
            ))
          : words.map((word, wIdx) => (
              <Fragment key={`wg-${wIdx}`}>
                <span className="split-word-group">
                  {Array.from(word).map((char, cIdx) => (
                    <span key={`c-${wIdx}-${cIdx}`} className="split-unit-wrap">
                      <span className="split-unit">{char}</span>
                    </span>
                  ))}
                </span>
                {wIdx < words.length - 1 ? ' ' : ''}
              </Fragment>
            ))}
      </span>
    </Tag>
  );
}
