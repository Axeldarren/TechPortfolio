import { useEffect } from 'react';
import { useViewTransitionState } from 'react-router-dom';

let pendingPath = null;
let expiry;
export function beginSectionFlight(event, path, current) {
  if (path === current || event.defaultPrevented || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey ||
      typeof document.startViewTransition !== 'function' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  pendingPath = path;
  clearTimeout(expiry);
  expiry = setTimeout(() => { pendingPath = null; }, 4000);
}
export function useSectionFlight(path, heading = false) {
  const active = useViewTransitionState(path);
  useEffect(() => {
    if (heading && !active && pendingPath === path) {
      pendingPath = null;
      clearTimeout(expiry);
    }
  }, [heading, active, path]);
  return active && pendingPath === path;
}
