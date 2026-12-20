import { useLayoutEffect, useRef } from 'react';
import SpinModel from './SpinModel';
import { ArrowRight, ExternalLink, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose, next, onNext }) {
  const dialog = useRef(null);
  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    // Close before React removes the dialog so the browser restores focus.
    return () => element.close();
  }, []);

  useLayoutEffect(() => {
    dialog.current.scrollTop = 0;
    dialog.current.querySelector('h2').focus({ preventScroll: true });
  }, [project]);

  return (
    <dialog ref={dialog} aria-labelledby="project-title" onCancel={onClose}
      onClick={event => { if (event.target === dialog.current) onClose(); }}>
      <div className="project-detail">
        <button className="icon-btn close" aria-label="Close project details" onClick={onClose}><X /></button>
        <p className="subtitle">{project.subtitle}</p>
        <h2 id="project-title" tabIndex={-1}>{project.title}</h2>
        {!project.confidential && project.image && (project.scene ? (
          <figure>
            <SpinModel key={project.id} scene={project.scene} poster={project.image} label={'Rotate the ' + project.title + ' cover'} />
            <figcaption>Interactive cover illustration created for this portfolio</figcaption>
          </figure>
        ) : <img src={project.image} alt={project.title + ' preview'} />)}
        <p>{project.fullDesc}</p>
        {project.features?.length > 0 && <ul className="bullets">
          {project.features.map(feature => <li key={feature}>{feature}</li>)}
        </ul>}
        <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        {!project.confidential && (project.demo || (project.github && !project.hideSource)) && (
          <div className="project-links">
            {project.demo && <a className="btn primary" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink /> Live demo</a>}
            {project.github && !project.hideSource && <a className="btn" href={project.github} target="_blank" rel="noreferrer"><Github /> View on GitHub</a>}
          </div>
        )}
        {next && (
          <button className="text-link next-project" onClick={() => onNext(next)}>
            Next · {next.title} <ArrowRight size={18} />
          </button>
        )}
      </div>
    </dialog>
  );
}
