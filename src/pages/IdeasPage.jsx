import { useEffect } from 'react';
import ArchiveCanvasSection from '../sections/ArchiveCanvasSection';

export default function IdeasPage() {
  useEffect(() => {
    document.title = 'Ideas - Sreedharan';
  }, []);

  return <ArchiveCanvasSection />;
}
