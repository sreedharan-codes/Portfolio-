import { useEffect } from 'react';
import StudioIntroSection from '../sections/StudioIntroSection';

export default function StudioPage() {
  useEffect(() => {
    document.title = 'Studio - Sreedharan';
  }, []);

  return <StudioIntroSection />;
}
