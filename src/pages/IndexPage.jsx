import { useEffect } from 'react';
import IndexDirectorySection from '../sections/IndexDirectorySection';

export default function IndexPage() {
  useEffect(() => {
    document.title = 'Index - Sreedharan';
  }, []);

  return <IndexDirectorySection />;
}
