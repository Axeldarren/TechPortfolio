import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Outlet, ScrollRestoration, useLocation, useNavigationType, useViewTransitionState } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Toaster } from './components/ui/toaster';
import { profile, experiences, allProjects } from './data';

const titles = {
  '/': profile.headline || experiences.find(e => e.current)?.role || 'Portfolio',
  '/experience': 'Experience',
  '/projects': 'Projects',
  '/about': 'About',
  '/contact': 'Contact',
  ...Object.fromEntries(allProjects.map(project => ['/projects/' + project.slug, project.title])),
};

// Chromium can reuse the last page’s smooth scrolling when scrollTo runs
// during a view transition. Resolve the new style before ScrollRestoration.
function ScrollMode({ smooth }) {
  useLayoutEffect(() => {
    getComputedStyle(document.documentElement).getPropertyValue('scroll-behavior');
  }, [smooth]);
  return null;
}

function usePageNavigation() {
  const { pathname, hash, state } = useLocation();
  const navigation = useNavigationType();
  const previous = useRef({ pathname, state });
  const projectTransition = useViewTransitionState('/projects/:slug');

  // ScrollRestoration runs first, so both snapshots use the final scroll position.
  useLayoutEffect(() => {
    const { pathname: from, state: previousState } = previous.current;
    previous.current = { pathname, state };
    document.title = profile.name + ' — ' + (titles[pathname] || 'Page not found');
    const anchor = hash && document.getElementById(hash.slice(1));
    if (from === pathname && !anchor && !state?.scrollSection) return;

    const isHistoryNavigation = navigation === 'POP';
    const returnSlug = isHistoryNavigation ? from.match(/^\/projects\/([^/]+)$/)?.[1] : state?.returnProject;
    const source = isHistoryNavigation ? previousState : state;
    const about = (pathname === '/' || pathname === '/about') && source?.fromAbout;
    const career = pathname === '/' && source?.fromCareer;
    const selector = career ? 'data-career-case' : 'data-project-slug';
    const card = from !== pathname && returnSlug && !about
      ? document.querySelector('[' + selector + '="' + CSS.escape(returnSlug) + '"]')
      : null;
    const projectLink = about ? document.querySelector('.island-link') : card?.querySelector('a');
    if (card?.matches('details')) card.open = true;
    if (projectLink && !about && (!isHistoryNavigation || career || card.matches('details'))) {
      const link = projectLink.getBoundingClientRect();
      if (link.top < document.querySelector('.site-header').offsetHeight || link.bottom > window.innerHeight) {
        card.scrollIntoView({ behavior: 'instant', block: 'center' });
      }
    }

    const section = anchor && anchor.id !== 'root' ? anchor : null;
    const target = projectLink || section || document.getElementById('main-content');
    target.focus({ preventScroll: true });
    document.documentElement.dataset.routeDirection = projectLink || state?.returnProject ? 'back' : 'forward';
  }, [pathname, hash, navigation, state]);

  useLayoutEffect(() => {
    if (!projectTransition) return;
    const media = document.querySelector('[data-project-media]');
    if (!media) return;
    // A cover outside the viewport would fly across unrelated content.
    const { top, bottom, height } = media.getBoundingClientRect();
    const headerHeight = document.querySelector('.site-header').offsetHeight;
    const visible = Math.min(bottom, window.innerHeight) - Math.max(top, headerHeight);
    if (visible < height / 2) return;
    media.style.viewTransitionName = 'project-cover';
    return () => { media.style.viewTransitionName = ''; };
  }, [pathname, projectTransition]);

  return { pathname, scrollSection: navigation !== 'POP' && state?.scrollSection };
}

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  const progress = useRef(null);
  const [careerPanels, setCareerPanels] = useState({});
  const { pathname, scrollSection } = usePageNavigation();

  useLayoutEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progress.current.style.transform = `scaleX(${fraction})`;
    };
    onScroll();
    const observer = new ResizeObserver(onScroll);
    observer.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      observer.disconnect();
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

  return (
    <>
      <div className="ambient-aurora" aria-hidden="true" />
      <div className="scroll-progress" ref={progress} aria-hidden="true" />
      <a className="skip" href="#main-content">Skip to content</a>
      <Navbar theme={theme} onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main id="main-content" className="wrap" tabIndex={-1} data-scroll-section={scrollSection || undefined}>
        <div className={document.startViewTransition ? undefined : 'page-enter'} key={pathname}>
          <Outlet context={{ careerPanels, setCareerPanels }} />
        </div>
      </main>
      <Footer />
      <ScrollMode smooth={scrollSection} />
      <ScrollRestoration />
      <Toaster />
    </>
  );
}
