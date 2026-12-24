import { useEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/Home';
import ExperiencePage from './pages/Experience';
import ProjectsPage from './pages/Projects';
import CaseStudy from './pages/CaseStudy';
import ContactPage from './pages/Contact';
import NotFound from './pages/NotFound';
import { Toaster } from './components/ui/toaster';
import { profile, experiences, allProjects } from './data';

const titles = {
  '/': experiences.find(e => e.current)?.role || 'Portfolio',
  '/experience': 'Experience',
  '/projects': 'Projects',
  '/contact': 'Contact',
  ...Object.fromEntries(allProjects.map(project => ['/projects/' + project.slug, project.title])),
};

// Latch the initial-load decision for this pathname. The curtain is only
// mounted for real route changes, so filtering or scrolling never retriggers it.
function RouteCurtain({ initial, navigation }) {
  const [enabled] = useState(() => !initial);
  if (!enabled) return null;
  return (
    <div className="route-curtain" data-navigation={navigation} aria-hidden="true" />
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { pathname } = useLocation();
  const navigation = useNavigationType();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#111827' : '#faf9f5';
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch { /* Theme still works for this visit. */ }
  }, [theme]);

  useEffect(() => {
    document.title = profile.name + ' — ' + (titles[pathname] || 'Page not found');
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (navigation !== 'POP') window.scrollTo(0, 0);
    document.getElementById('main-content').focus({ preventScroll: true });
  }, [pathname, navigation]);

  return (
    <>
      <div className="ambient-aurora" aria-hidden="true" />
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }} aria-hidden="true" />
      <a className="skip" href="#main-content">Skip to content</a>
      <Navbar key={pathname} theme={theme} onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main id="main-content" className="wrap" tabIndex={-1}>
        <div key={pathname} className="page-enter" data-navigation={navigation === 'POP' ? 'back' : 'forward'}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<CaseStudy />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      <Footer />
      <RouteCurtain key={"curtain:" + pathname} initial={previousPath.current === pathname}
        navigation={navigation === 'POP' ? 'back' : 'forward'} />
      <Toaster />
    </>
  );
}
