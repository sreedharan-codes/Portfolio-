import { useRef } from 'react';
import gsap from 'gsap';

/**
 * Reusable magnetic wrapper applying subtle pointer pull on fine-pointer devices.
 */
export default function MagneticButton({
  children,
  className = '',
  strength = 0.22,
  ...rest
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const relY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    gsap.to(el, {
      x: Math.max(-10, Math.min(10, relX)),
      y: Math.max(-8, Math.min(8, relY)),
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handleLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.45)',
    });
  };

  return (
    <div
      ref={ref}
      className={`magnetic-wrap ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...rest}
    >
      {children}
    </div>
  );
}
