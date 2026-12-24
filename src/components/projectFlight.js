import { useEffect } from 'react';
import { useViewTransitionState } from 'react-router-dom';

// The flight is armed only by an actual project-card activation, not by
// direct URLs, an adjacent case link, filters, history traversal or new tabs.
let pending = null;
let expiry;
export function beginProjectFlight(event, slug) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey || typeof document.startViewTransition !== 'function' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  pending = slug;
  clearTimeout(expiry);
  expiry = setTimeout(() => { pending = null; }, 4000);
  return true;
}
export function useProjectFlight(slug, destination = false) {
  const transitioning = useViewTransitionState('/projects/' + slug);
  const active = transitioning && pending === slug;
  useEffect(() => {
    if (destination && !transitioning && pending === slug) {
      pending = null;
      clearTimeout(expiry);
    }
  }, [destination, transitioning, slug]);
  return active;
}
