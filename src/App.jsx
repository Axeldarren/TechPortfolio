import { useEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/Home';
import ExperiencePage from './pages/Experience';
import ProjectsPage from './pages/Projects';
import ContactPage from './pages/Contact';
import NotFound from './pages/NotFound';
import { Toaster } from './components/ui/toaster';
import { profile, experiences } from './data';

const titles = {
  '/': experiences.find(e => e.current)?.role || 'Portfolio',
  '/experience': 'Experience',
  '/projects': 'Projects',
  '/contact': 'Contact',
};

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#101114' : '#fafbfc';
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch { /* Theme still works for this visit. */ }
  }, [theme]);

  useEffect(() => {
    document.title = profile.name + ' — ' + (titles[pathname] || 'Page not found');
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.scrollTo(0, 0);
    document.getElementById('main-content').focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main-content">Skip to content</a>
      <Navbar key={pathname} theme={theme} onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main id="main-content" className="wrap" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Toaster />
    </>
  );
}
