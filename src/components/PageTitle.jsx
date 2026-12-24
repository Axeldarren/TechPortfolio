import { useSectionFlight } from './sectionFlight';
export default function PageTitle({ path, children, ...props }) {
  const flight = useSectionFlight(path, true);
  return <h1 {...props} data-section-flight={flight || undefined} data-title-variant={flight && (path === '/experience' || path === '/projects') ? 'same' : undefined}>{children}</h1>;
}
