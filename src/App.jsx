import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Toaster } from './components/ui/toaster';
import { profile, experiences, allProjects } from './data';

const titles = {
  '/': experiences.find(e => e.current)?.role || 'Portfolio',
  '/experience': 'Experience',
  '/projects': 'Projects',
  '/contact': 'Contact',
  ...Object.fromEntries(allProjects.map(project => ['/projects/' + project.slug, project.title])),
};

// Native transitions are handled by the data router. Use CSS entry only in
// browsers without the View Transition API, avoiding double animation.
function PageMotion({ native, direction, children }) {
  const [nativeTransition] = useState(native);
  return <div className="page-enter" data-native-motion={nativeTransition} data-navigation={direction}>{children}</div>;
}

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { pathname, state } = useLocation();
  const navigation = useNavigationType();
  const nativeTransition = typeof document.startViewTransition === 'function';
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

  useLayoutEffect(() => {
    document.documentElement.dataset.routeDirection = navigation === 'POP' ? 'back' : 'forward';
    document.title = profile.name + ' — ' + (titles[pathname] || 'Page not found');
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (navigation !== 'POP') {
      const returnCard = pathname === '/projects' && state?.returnProject
        ? document.querySelector('[data-project-slug="' + CSS.escape(state.returnProject) + '"]') : null;
      window.scrollTo(0, 0);
      if (returnCard) {
        const bounds = returnCard.querySelector('.cover').getBoundingClientRect();
        if (bounds.top < 0 || bounds.bottom > window.innerHeight) {
          returnCard.scrollIntoView({ behavior: 'instant', block: 'center' });
        }
      }
    }
    document.getElementById('main-content').focus({ preventScroll: true });
  }, [pathname, navigation, state]);

  return (
    <>
      <div className="ambient-aurora" aria-hidden="true" />
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }} aria-hidden="true" />
      <a className="skip" href="#main-content">Skip to content</a>
      <Navbar key={pathname} theme={theme} onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main id="main-content" className="wrap" tabIndex={-1}>
        <PageMotion key={pathname} native={nativeTransition} direction={navigation === 'POP' ? 'back' : 'forward'}>
          <Outlet />
        </PageMotion>
      </main>
      <Footer />
      <Toaster />
    </>
  );
}
