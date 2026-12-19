import { useLayoutEffect, useRef } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const dialog = useRef(null);
  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    // Close before React removes the dialog so the browser restores focus.
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="project-title" onCancel={onClose}
      onClick={event => { if (event.target === dialog.current) onClose(); }}>
      <div className="project-detail">
        <button className="icon-btn close" aria-label="Close project details" onClick={onClose}><X /></button>
        <p className="subtitle">{project.subtitle}</p>
        <h2 id="project-title">{project.title}</h2>
        {!project.confidential && project.image && <img src={project.image} alt={project.title + ' preview'} />}
        <p>{project.fullDesc}</p>
        <ul className="bullets">
          {project.features.map(feature => <li key={feature}>{feature}</li>)}
        </ul>
        <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        {!project.confidential && (project.demo || project.github) && (
          <div className="project-links">
            {project.demo && <a className="btn primary" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink /> Live demo</a>}
            {project.github && <a className="btn" href={project.github} target="_blank" rel="noreferrer"><Github /> View on GitHub</a>}
          </div>
        )}
      </div>
    </dialog>
  );
}
