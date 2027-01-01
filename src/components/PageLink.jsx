import { Link, useLocation, useResolvedPath } from 'react-router-dom';

export function PageLink({ to, state, ...props }) {
  const { pathname } = useLocation();
  const target = useResolvedPath(to);
  const samePage = pathname === target.pathname;
  const scrollHome = target.pathname === '/' && !target.search;
  const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <Link {...props} to={to} viewTransition={!samePage && motion}
      state={samePage && (target.hash || scrollHome) ? { ...state, scrollSection: true } : state} />
  );
}
