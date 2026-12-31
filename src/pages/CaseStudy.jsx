import { useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { PageLink as Link } from '../components/PageLink';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Maximize2 } from 'lucide-react';
import { allProjects } from '../data';
import ProjectArt from '../components/ProjectArt';
import SpinModel from '../components/SpinModel';
import ProjectMedia from '../components/ProjectMedia';
import NotFound from './NotFound';
import './case-study.css';

function Journey({ project }) {
  const [index, setIndex] = useState(0);
  const steps = project.journey;
  const mobileDemo = project.artwork === 'approval' && !project.image && steps.length === 3 && steps.every(step => !step.image);
  const visual = !project.confidential && (mobileDemo || steps.every(step => step.image));
  const current = steps[index];

  return (
    <section className="journey">
      <h2>The user journey</h2>
      {visual ? (
        <div className="walkthrough">
          <div className={mobileDemo ? 'step-visual phone-preview' : 'step-visual'}>
            {mobileDemo ? <ProjectArt project={project} step={index} />
              : (
                <a href={current.image} target="_blank" rel="noreferrer" aria-label={'Open full image in a new tab · ' + current.title}>
                  <img src={current.image} alt={current.alt || current.title} />
                  <Maximize2 aria-hidden="true" />
                </a>
              )}
          </div>
          <div className="step-copy">
            <div className="steps" role="group" aria-label="Journey steps">
              {steps.map((step, i) => (
                <button key={i} onClick={() => setIndex(i)} aria-label={'Step ' + (i + 1) + ': ' + step.title}
                  aria-pressed={i === index}>{i + 1}</button>
              ))}
            </div>
            <div aria-live="polite" aria-atomic="true">
              <h3>{current.title}</h3>
              <p>{current.detail}</p>
            </div>
            <button className="text-link" onClick={() => setIndex((index + 1) % steps.length)}>
              {index === steps.length - 1 ? 'Start again' : 'Next step'} <ArrowRight size={17} />
            </button>
          </div>
        </div>
      ) : (
        <ol className="journey-list">
          {steps.map((step, i) => (
            <li key={i}>
              <span aria-hidden="true">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function ProjectLinks({ project }) {
  if (project.confidential || !(project.demo || (project.github && !project.hideSource))) return null;
  return (
    <div className="project-links">
      {project.demo && <a className="btn primary" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink /> Live demo</a>}
      {project.github && !project.hideSource && <a className="btn" href={project.github} target="_blank" rel="noreferrer"><Github /> View on GitHub</a>}
    </div>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const { state } = useLocation();
  const index = allProjects.findIndex(item => item.slug === slug);
  if (index === -1) return <NotFound />;

  const project = allProjects[index];
  const next = allProjects[(index + 1) % allProjects.length];
  const back = state?.fromHome ? '/' : '/projects' + (state?.filters || '');
  const returnProject = state?.sourceSlug || slug;

  return (
    <article className="case-study">
      <Link className="text-link case-back" to={back} state={{ returnProject }}>
        <ArrowLeft size={17} />
        {state?.fromHome ? 'Back to homepage' : state?.filters ? 'Back to results' : 'All projects'}
      </Link>
      <header className="case-lead">
        <div>
          <p className="case-label">{project.subtitle}</p>
          <h1>{project.title}</h1>
          <p className="case-summary">{project.description}</p>
          <dl className="case-meta">
            {project.role && <div><dt>My role</dt><dd>{project.role}</dd></div>}
            {project.scope && <div><dt>Scope</dt><dd>{project.scope}</dd></div>}
          </dl>
          <ProjectLinks project={project} />
        </div>
        <figure>
          <ProjectMedia className="case-hero" slug={slug}>
            {project.scene && !project.confidential ? (
              <SpinModel key={slug} scene={project.scene} poster={project.image} label={'Rotate the ' + project.title + ' cover'} />
            ) : (
              <div className="cover"><ProjectArt project={project} /></div>
            )}
          </ProjectMedia>
          {project.caption && <figcaption>{project.caption}</figcaption>}
        </figure>
      </header>

      <section className="case-section">
        <h2>Why build this?</h2>
        <div>
          <p>{project.fullDesc}</p>
          {project.contribution && <p>{project.contribution}</p>}
        </div>
      </section>
      {project.journey?.length > 0 && <Journey key={slug} project={project} />}
      {project.storeShowcase && (
        <section className="store-showcase">
          <div className="store-showcase-head">
            <h2>{project.storeShowcase.title}</h2>
            <span className="store-badge">{project.storeShowcase.badge}</span>
          </div>
          <figure className="store-frame">
            <div className="store-chrome" aria-hidden="true">
              <div className="store-dots"><i /><i /><i /></div>
              <div className="store-url">{project.storeShowcase.url}</div>
            </div>
            <a className="store-viewport" href={project.storeShowcase.image} target="_blank" rel="noreferrer"
              aria-label={'Open full image in a new tab · ' + project.storeShowcase.title}>
              <img src={project.storeShowcase.image} alt={project.storeShowcase.alt || project.storeShowcase.title} />
              <Maximize2 aria-hidden="true" />
            </a>
          </figure>
          {project.storeShowcase.caption && <p className="store-caption">{project.storeShowcase.caption}</p>}
        </section>
      )}
      {project.challenge && (
        <section className="case-section">
          <h2>The challenge</h2>
          <div>
            {project.challengeTitle && <h3>{project.challengeTitle}</h3>}
            <p>{project.challenge}</p>
            {project.solution && <><h3>The solution</h3><p>{project.solution}</p></>}
          </div>
        </section>
      )}
      {project.outcome && (
        <section className="case-section">
          <h2>The outcome</h2>
          <p>{project.outcome}</p>
        </section>
      )}
      <section className="case-section case-stack">
        <h2>Tech stack</h2>
        <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </section>
      {next !== project && (
        <Link className="next-case" to={'/projects/' + next.slug} state={state}>
          <div><span className="case-label">Next project</span><h2>{next.title}</h2></div>
          <ArrowRight aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}
