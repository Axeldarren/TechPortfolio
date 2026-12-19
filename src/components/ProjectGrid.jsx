import { useState } from 'react';
import { ArrowUpRight, LockKeyhole } from 'lucide-react';
import ProjectModal from './ProjectModal';

export default function ProjectGrid({ projects, preview = false }) {
  const [selected, setSelected] = useState(null);
  return (
    <>
      <div className={preview ? 'project-grid preview' : 'project-grid'}>
        {projects.map(project => (
          <article key={project.id} className="project">
            <div className="cover">
              {project.confidential ? <><LockKeyhole /> Private project</> :
                project.image ? <img loading="lazy" src={project.image} alt="" /> : project.subtitle}
            </div>
            <div className="project-copy">
              <h3>
                <button aria-haspopup="dialog" onClick={() => setSelected(project)}>
                  {project.title} <ArrowUpRight size={20} aria-hidden="true" />
                </button>
              </h3>
              <p>{project.description}</p>
              <div className="tags">{project.tags.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
