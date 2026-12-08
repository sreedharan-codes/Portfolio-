import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToTarget } from '../hooks/useLenisScroll';
import HomePosterStage from '../sections/HomePosterStage';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import AcademicsSection from '../sections/AcademicsSection';
import WorksSection from '../sections/WorksSection';
import SkillsSection from '../sections/SkillsSection';
import PlaygroundSection from '../sections/PlaygroundSection';
import BeyondCodingSection from '../sections/BeyondCodingSection';
import JourneySection from '../sections/JourneySection';
import ExploringSection from '../sections/ExploringSection';
import AchievementsSection from '../sections/AchievementsSection';
import PersonalitySection from '../sections/PersonalitySection';
import ContactSection from '../sections/ContactSection';
import Footer from '../components/Footer';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    document.title = 'Sreedharan V A';
  }, []);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = setTimeout(() => {
        scrollToTarget(targetId, -76);
      }, 80);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [location.hash]);

  return (
    <div className="home-portfolio-flow">
      {/* Full-viewport landing poster at top; scrolling reveals Hero below */}
      <HomePosterStage />
      <HeroSection />
      <AboutSection />
      <AcademicsSection />
      <WorksSection />
      <SkillsSection />
      <PlaygroundSection />
      <BeyondCodingSection />
      <JourneySection />
      <ExploringSection />
      <AchievementsSection />
      <PersonalitySection />
      <ContactSection />
      <Footer />
    </div>
  );
}
