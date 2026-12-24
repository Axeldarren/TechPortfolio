import { Link, NavLink, useLocation, useResolvedPath } from 'react-router-dom';

// Only page navigation gets a cinematic transition. Same-page filters and
// hash links retain immediate behavior, and reduced-motion users opt out.
function usePageTransition(to) {
  const { pathname } = useLocation();
  const target = useResolvedPath(to);
  return target.pathname !== pathname && !matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function PageLink({ to, ...props }) {
  const viewTransition = usePageTransition(to);
  return <Link {...props} to={to} viewTransition={viewTransition} />;
}

export function PageNavLink({ to, ...props }) {
  const viewTransition = usePageTransition(to);
  return <NavLink {...props} to={to} viewTransition={viewTransition} />;
}
