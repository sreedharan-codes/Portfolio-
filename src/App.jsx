import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { useLenisScroll } from './hooks/useLenisScroll';
import Navbar from './components/Navbar';
import Backdrop from './components/Backdrop';
import LiquidBlobCursor from './components/LiquidBlobCursor';
import HomePage from './pages/HomePage';
import StudioPage from './pages/StudioPage';
import IndexPage from './pages/IndexPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import IdeasPage from './pages/IdeasPage';

function AppShell() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isArchive = location.pathname === '/archive';

  // Lenis smooth scrolling active on all scrollable routes (including Home!)
  useLenisScroll(!isArchive, location.pathname);

  return (
    <div className={`app-shell ${isArchive ? 'is-locked-viewport' : ''}`}>
      <Backdrop showHeroAccent={isHome} />
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/studio" element={<StudioPage />} />
          <Route path="/works" element={<IndexPage />} />
          <Route path="/works/:slug" element={<ProjectDetailPage />} />
          <Route path="/archive" element={<IdeasPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <LiquidBlobCursor />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppShell />
      </BrowserRouter>
    </ThemeProvider>
  );
}
