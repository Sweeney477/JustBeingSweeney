import React, { useEffect, lazy, Suspense, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

const SearchModal = lazy(() => import('./components/SearchModal'));

const HomePage = lazy(() => import('./pages/HomePage'));
const ProjectsIndexPage = lazy(() => import('./pages/ProjectsIndexPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const VibeIndexPage = lazy(() => import('./pages/VibeIndexPage'));
const VibeDetailPage = lazy(() => import('./pages/VibeDetailPage'));
const PhotosIndexPage = lazy(() => import('./pages/PhotosIndexPage'));
const PhotoDetailPage = lazy(() => import('./pages/PhotoDetailPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// In production we intentionally do NOT ship an accessible Studio route.
// If you ever want to temporarily enable it, set VITE_ENABLE_STUDIO=true.
const ENABLE_STUDIO = import.meta.env.DEV || import.meta.env.VITE_ENABLE_STUDIO === 'true';
const StudioPage = ENABLE_STUDIO ? lazy(() => import('./components/StudioPage')) : null;

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Initialize theme based on preference or system
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
  }, []);

  // Toggle class on body/html for Tailwind dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className={`min-h-screen flex flex-col font-sans selection:bg-brand-accent selection:text-white relative`}>
        <Navbar
          darkMode={darkMode}
          toggleDarkMode={() => setDarkMode(!darkMode)}
          onSearchClick={() => setSearchOpen(true)}
        />

        <main className="flex-grow">
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsIndexPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/vibe" element={<VibeIndexPage />} />
              <Route path="/vibe/:slug" element={<VibeDetailPage />} />
              <Route path="/photos" element={<PhotosIndexPage />} />
              <Route path="/photos/:slug" element={<PhotoDetailPage />} />
              {ENABLE_STUDIO && StudioPage ? <Route path="/studio/*" element={<StudioPage />} /> : null}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />

        <Suspense fallback={null}>
          <SearchModal
            isOpen={searchOpen}
            onClose={() => setSearchOpen(false)}
          />
        </Suspense>

        <Analytics />
      </div>
    </BrowserRouter>
  );
}

export default App;