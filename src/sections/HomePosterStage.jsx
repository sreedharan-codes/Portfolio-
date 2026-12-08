import MorphingPoster from '../components/MorphingPoster';
import { scrollToTarget } from '../hooks/useLenisScroll';

export default function HomePosterStage() {
  return (
    <section
      id="landing"
      className="home-poster-stage"
      aria-label="Sreedharan Poster Showcase"
    >
      <MorphingPoster />
      <button
        type="button"
        className="landing-scroll-cue"
        onClick={() => scrollToTarget('hero', -76)}
        aria-label="Scroll down to introduction hero section"
      >
        <span className="hand-bracket-label">[ scroll to enter ↓ ]</span>
      </button>
    </section>
  );
}
