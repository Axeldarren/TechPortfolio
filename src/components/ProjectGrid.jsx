import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import ProjectArt from './ProjectArt';
import { useLocation } from 'react-router-dom';
import { beginProjectFlight, useProjectFlight } from './projectFlight';
import { PageLink as Link } from './PageLink';

const ROTATION_INTERVAL = 5000;
const INTERACTION_COOLDOWN = 8000;
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function ProjectCover({ project, selected, mirror }) {
  const direction = useProjectFlight(project.slug, 'grid');
  const flight = direction === 'open' ? selected : direction === 'close' && !mirror;
  return <div className="cover" data-project-flight={flight || undefined}><ProjectArt project={project} /></div>;
}

export default function ProjectGrid({ projects, preview = false }) {
  const { search } = useLocation();
  const grid = useRef(null);
  const showcase = useRef(null);
  const lastInteraction = useRef(-Infinity);
  const [visible, setVisible] = useState(typeof IntersectionObserver === 'undefined');
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [flightIndex, setFlightIndex] = useState(null);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => matchMedia(REDUCED_MOTION).matches);

  // Two trailing mirrors match the maximum number of cards visible at once.
  // They allow the forward scroll to finish on an identical frame before resetting.
  const canLoop = preview && projects.length > 2;
  const cards = canLoop ? [...projects, ...projects.slice(0, 2)] : projects;

  const geometry = useCallback(() => {
    const el = grid.current;
    if (!el || el.children.length < 2) return null;
    const first = el.children[0].offsetLeft;
    const step = el.children[1].offsetLeft - first;
    const cycle = canLoop ? el.children[projects.length].offsetLeft - first : 0;
    return { el, step, cycle, max: el.scrollWidth - el.clientWidth };
  }, [canLoop, projects.length]);

  const normalize = useCallback(() => {
    const g = geometry();
    if (g?.cycle && g.el.scrollLeft >= g.cycle - 1) {
      const left = Math.max(0, g.el.scrollLeft - g.cycle);
      g.el.scrollTo({ left, behavior: 'instant' });
    }
  }, [geometry]);

  const move = useCallback((direction) => {
    const g = geometry();
    if (!g || g.max <= 1 || g.step <= 0) return;
    const { el, step, cycle, max } = g;
    const behavior = matchMedia(REDUCED_MOTION).matches ? 'instant' : 'smooth';
    if (cycle && el.scrollLeft >= cycle - 1) normalize();
    let left = el.scrollLeft + direction * step;
    if (direction < 0 && el.scrollLeft < 1) {
      if (cycle) {
        // Jump between visually identical leading and trailing slides, then rewind one.
        el.scrollTo({ left: cycle, behavior: 'instant' });
        requestAnimationFrame(() => {
          if (grid.current === el) el.scrollTo({ left: cycle - step, behavior });
        });
        return;
      }
      left = max;
    } else if (!cycle && direction > 0 && el.scrollLeft >= max - 1) {
      left = 0;
    }
    el.scrollTo({ left: Math.max(0, Math.min(max, left)), behavior });
  }, [geometry, normalize]);

  const interact = () => { lastInteraction.current = performance.now(); };
  const manualMove = (direction) => {
    interact();
    move(direction);
  };

  useEffect(() => {
    if (!preview) return;
    const media = matchMedia(REDUCED_MOTION);
    const onMotionChange = () => setReducedMotion(media.matches);
    media.addEventListener('change', onMotionChange);
    const observer = typeof IntersectionObserver === 'undefined' ? null
      : new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    if (observer && showcase.current) observer.observe(showcase.current);
    return () => {
      media.removeEventListener('change', onMotionChange);
      observer?.disconnect();
    };
  }, [preview]);

  useEffect(() => {
    if (!preview || !canLoop || !grid.current) return;
    const el = grid.current;
    let timer;
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(normalize, 160);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      clearTimeout(timer);
    };
  }, [preview, canLoop, normalize]);

  useEffect(() => {
    if (!preview || projects.length < 2 || !visible || paused || hovered || focused || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (document.hidden || performance.now() - lastInteraction.current < INTERACTION_COOLDOWN) return;
      move(1);
    }, ROTATION_INTERVAL);
    return () => window.clearInterval(timer);
  }, [preview, projects.length, visible, paused, hovered, focused, reducedMotion, move]);

  const gallery = (
    <>
      <div ref={grid} className={preview ? 'project-grid preview' : 'project-grid'} id={preview ? 'featured-projects-track' : undefined}>
        {cards.map((project, i) => {
          const mirror = i >= projects.length;
          return (
            <article key={mirror ? 'mirror-' + project.id : project.id} className="project" data-project-slug={!mirror ? project.slug : undefined} aria-hidden={mirror || undefined}>
              <ProjectCover project={project} selected={flightIndex === i} mirror={mirror} />
              <div className="project-copy">
                <h3>
                  <Link to={'/projects/' + project.slug} state={{ filters: search }} tabIndex={mirror ? -1 : undefined} onClick={event => { if (beginProjectFlight(event, project.slug)) setFlightIndex(i); }}>
                    {project.title} <ArrowUpRight size={22} aria-hidden="true" />
                  </Link>
                </h3>
                <p>{project.description}</p>
                <div className="tags">{project.tags.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div>
              </div>
            </article>
          );
        })}
      </div>
      {preview && projects.length > 1 && (
        <div className={'gallery-controls' + (projects.length === 2 ? ' pair' : '')}>
          <button type="button" className="icon-btn" onClick={() => manualMove(-1)} aria-label="Previous featured project" aria-controls="featured-projects-track"><ArrowLeft /></button>
          {!reducedMotion && (
            <button type="button" className="icon-btn gallery-autoplay" onClick={() => {
              if (paused) {
                lastInteraction.current = -Infinity;
                setFocused(false);
              } else interact();
              setPaused(value => !value);
            }}
              aria-label={paused ? 'Resume featured projects autoplay' : 'Pause featured projects autoplay'}
              aria-controls="featured-projects-track" title={paused ? 'Resume autoplay' : 'Pause autoplay'}>
              {paused ? <Play size={18} /> : <Pause size={18} />}
            </button>
          )}
          <button type="button" className="icon-btn" onClick={() => manualMove(1)} aria-label="Next featured project" aria-controls="featured-projects-track"><ArrowRight /></button>
        </div>
      )}
    </>
  );

  if (!preview) return gallery;
  return (
    <div ref={showcase} className="project-showcase" role="region" aria-label="Featured projects carousel"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={event => { if (event.pointerType === 'mouse') setHovered(false); }}
      onFocusCapture={event => setFocused(event.target.matches(':focus-visible'))}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onPointerDown={interact} onPointerUp={interact} onPointerCancel={interact} onWheel={interact}
      onTouchStart={interact} onTouchEnd={interact}>
      {gallery}
    </div>
  );
}
