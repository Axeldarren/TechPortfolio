import { useViewTransitionState } from 'react-router-dom';

// The router reports both ends even on browser Back and Forward. Only a
// matching cover and case study can share an image during a transition.
export default function ProjectMedia({ className, slug, children }) {
  const home = useViewTransitionState('/');
  const gallery = useViewTransitionState('/projects');
  const project = useViewTransitionState('/projects/' + slug);
  const active = project && (home || gallery);
  return (
    <div className={className} data-project-media={active ? slug : undefined}>
      {children}
    </div>
  );
}
