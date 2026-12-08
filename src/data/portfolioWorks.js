import { createStudioArtUri } from '../assets/studioArt';
import hotLabelsPhoto from '../assets/illustrations/hot-labels-art.jpg';

/**
 * Featured portfolio works.
 * Add new projects by appending objects to PORTFOLIO_WORKS.
 * Replace placeholder entries with real URLs, descriptions, and screenshots.
 */
export const PORTFOLIO_WORKS = [
  {
    id: 'work-1',
    slug: 'mondo-fizz',
    title: 'Kinetic Studio Showcase',
    category: 'Creative Frontend',
    isPlaceholder: true,
    description:
      '[Placeholder Project] An experimental editorial showcase built with smooth Lenis scrolling, SVG morphing typography, and GSAP ScrollTrigger choreography.',
    technologies: ['React', 'GSAP', 'Lenis', 'CSS3'],
    thumbnail: createStudioArtUri({
      kind: 0,
      paletteIndex: 0,
      label: 'KINETIC',
      subLabel: 'FRONTEND',
      aspect: 'landscape',
    }),
    liveUrl: '/works/mondo-fizz',
    isInternalDemo: true,
    githubUrl: '', // Supply real GitHub repo URL when ready
  },
  {
    id: 'work-2',
    slug: 'can-club',
    title: 'Interactive Visual Archive',
    category: 'UI/UX & Motion',
    isPlaceholder: true,
    description:
      '[Placeholder Project] A draggable 2D infinite canvas interface with inertia physics, modular layout tiling, and spotlight card expansion.',
    technologies: ['React', 'JavaScript', 'CSS Transforms'],
    thumbnail: createStudioArtUri({
      kind: 1,
      paletteIndex: 1,
      label: 'ARCHIVE',
      subLabel: 'CANVAS',
      aspect: 'landscape',
    }),
    liveUrl: '/archive',
    isInternalDemo: true,
    githubUrl: '',
  },
  {
    id: 'work-3',
    slug: 'hot-labels',
    title: 'Packaging & Label Concept',
    category: 'Digital Art',
    isPlaceholder: true,
    description:
      '[Placeholder Project] Bold illustration-driven product showcase pairing hand-inked character artwork with responsive editorial storytelling.',
    technologies: ['Figma', 'Digital Art', 'React', 'GSAP'],
    thumbnail: hotLabelsPhoto,
    liveUrl: '/works/hot-labels',
    isInternalDemo: true,
    githubUrl: '',
  },
  {
    id: 'work-4',
    slug: 'night-owl',
    title: 'Algorithm Visualizer Concept',
    category: 'Engineering',
    isPlaceholder: true,
    description:
      '[Placeholder Project — Replace with your C++/Java/JS engineering project] Interactive step-by-step visualization exploring core data structures and runtime state.',
    technologies: ['JavaScript', 'C++', 'HTML', 'CSS'],
    thumbnail: createStudioArtUri({
      kind: 9,
      paletteIndex: 2,
      label: 'ALGO LAB',
      subLabel: 'CONCEPT',
      aspect: 'landscape',
    }),
    liveUrl: '/works/night-owl',
    isInternalDemo: true,
    githubUrl: '',
  },
];
