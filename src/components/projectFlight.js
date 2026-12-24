import { useEffect } from 'react';
import { useViewTransitionState } from 'react-router-dom';

let pending = null;
let expiry;
export function beginProjectFlight(event, slug, direction = 'open') {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey || typeof document.startViewTransition !== 'function' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  pending = { slug, direction };
  clearTimeout(expiry);
  expiry = setTimeout(() => { pending = null; }, 4000);
  return true;
}
export function useProjectFlight(slug, role) {
  const transitioning = useViewTransitionState('/projects/' + slug);
  const direction = transitioning && pending?.slug === slug ? pending.direction : null;
  useEffect(() => {
    if (!transitioning && pending?.slug === slug &&
        ((pending.direction === 'open' && role === 'case') || (pending.direction === 'close' && role === 'grid'))) {
      pending = null;
      clearTimeout(expiry);
    }
  }, [role, transitioning, slug]);
  return direction;
}
