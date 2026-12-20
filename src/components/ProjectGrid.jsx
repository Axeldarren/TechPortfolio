import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import ProjectArt from './ProjectArt';
import ProjectModal from './ProjectModal';

export default function ProjectGrid({ projects, preview = false }) {
  const [selected, setSelected] = useState(null);
  const grid = useRef(null);
  function move(direction) {
    const el = grid.current;
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
    const max = el.scrollWidth - el.clientWidth;
    let left = el.scrollLeft + direction * step;
    if (direction > 0 && el.scrollLeft >= max - 1) left = 0;
    if (direction < 0 && el.scrollLeft < 1) left = max;
    el.scrollTo({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  return (
    <>
      <div ref={grid} className={preview ? 'project-grid preview' : 'project-grid'}>
        {projects.map(project => (
          <article key={project.id} className="project">
            <div className="cover"><ProjectArt project={project} /></div>
            <div className="project-copy">
              <h3>
                <button aria-haspopup="dialog" onClick={() => setSelected(project)}>
                  {project.title} <ArrowUpRight size={22} aria-hidden="true" />
                </button>
              </h3>
              <p>{project.description}</p>
              <div className="tags">{project.tags.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
      {preview && projects.length > 1 && (
        <div className={'gallery-controls' + (projects.length === 2 ? ' pair' : '')}>
          <button className="icon-btn" onClick={() => move(-1)} aria-label="Previous featured project"><ArrowLeft /></button>
          <button className="icon-btn" onClick={() => move(1)} aria-label="Next featured project"><ArrowRight /></button>
        </div>
      )}
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)}
        next={projects.length > 1 && projects[(projects.indexOf(selected) + 1) % projects.length]}
        onNext={setSelected} />}
    </>
  );
}
