import { useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Check,
} from 'lucide-react';
import BriefExample from './BriefExample';
import { allProjects } from '../data';
import { PageLink } from './PageLink';
import ProjectArt from './ProjectArt';
import ProjectMedia from './ProjectMedia';
import ProjectGrid from './ProjectGrid';

const featured = allProjects.filter(project => project.featured);
const stories = featured.filter(project => project.homeStory);
const creative = featured.filter(project => !project.homeStory);

// Short examples for the illustrations, independent of any real transactions or briefs.
const brief = ['Feature brief', 'Generated draft', 'Reviewer’s question'].map(label => ({ label }));
const approval = [
  { label: 'Request', text: 'An employee requests a cash advance for a trip to Bandung.' },
  { label: 'Review', text: 'A manager checks the latest status and signs the document.' },
  { label: 'Confirmation', text: 'The employee can see the approval in their history.' },
];

function ProjectDemo({ project }) {
  const [step, setStep] = useState(0);
  const start = useRef(null);
  const flow = project.confidential ? null : project.slug === 'prdify' ? brief
    : project.artwork === 'approval' && !project.image ? approval : null;
  const item = flow?.[step];

  function advance(by) {
    setStep(previous => (previous + flow.length + by) % flow.length);
  }

  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    advance(event.key === 'ArrowRight' ? 1 : -1);
  }

  function startSwipe(event) {
    if (!event.isPrimary || event.pointerType !== 'touch') return;
    start.current = event.clientX;
  }

  function endSwipe(event) {
    if (!event.isPrimary || start.current == null) return;
    const distance = event.clientX - start.current;
    start.current = null;
    if (Math.abs(distance) > 40) advance(distance < 0 ? 1 : -1);
  }

  return (
    <div className="project-demo" role="group" aria-label={project.title + ' illustrated example'}>
      <div className={flow ? 'flow-visual' : undefined}
        onPointerDown={flow ? startSwipe : undefined}
        onPointerUp={flow ? endSwipe : undefined}
        onPointerCancel={() => { start.current = null; }}>
        <ProjectMedia className="story-art" slug={project.slug}>
          {flow === brief ? <BriefExample step={step} />
            : <ProjectArt project={project} step={flow ? step : undefined} />}
          {flow === approval && (
            <div className="flow-note" key={step}>
              <svg viewBox="0 0 100 50" fill="none" aria-hidden="true">
                <path d="M93 40Q78 2 7 21M22 4Q15 16 5 21L29 32" />
              </svg>
              <span>{item.text}</span>
              {step === 2 && <b><Check size={16} /> Approved</b>}
            </div>
          )}
        </ProjectMedia>
      </div>
      {flow && (
        <div className="flow-nav" onKeyDown={onKeyDown}>
          <span aria-live="polite" aria-atomic="true">
            <b>{step + 1} / {flow.length}</b> {item.label}
            <span className="flow-description">{item.text || project.journey?.[step]?.detail}</span>
          </span>
          <button aria-label={'Previous step in ' + project.title}
            onClick={() => advance(-1)}><ArrowLeft /></button>
          <button aria-label={'Next step in ' + project.title}
            onClick={() => advance(1)}><ArrowRight /></button>
        </div>
      )}
    </div>
  );
}

export default function SelectedProjects() {
  if (!stories.length) return null;
  return (
    <section className="home-section stories" aria-labelledby="selected-title">
      <div className="section-heading">
        <h2 id="selected-title">Selected <em>projects</em></h2>
        <PageLink className="text-link" to="/projects">All projects <ArrowUpRight size={17} /></PageLink>
      </div>
      <div className="project-grid">
        {stories.map(project => (
          <article key={project.slug} data-project-slug={project.slug}>
            <ProjectDemo project={project} />
            <h3>{project.title}</h3>
            <p className="story-role">{project.role}</p>
            <p>{project.homeStory}</p>
            <PageLink className="text-link" to={'/projects/' + project.slug}
              state={{ fromHome: true, sourceSlug: project.slug }}
              aria-label={'Read the ' + project.title + ' case study'}>
              Read the case study <ArrowUpRight size={17} />
            </PageLink>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CreativeProjects() {
  if (!creative.length) return null;
  return (
    <section className="home-section creative" aria-labelledby="creative-title">
      <div className="section-heading">
        <h2 id="creative-title">Creative <em>work</em></h2>
        {!stories.length && <PageLink className="text-link" to="/projects">All projects <ArrowUpRight size={17} /></PageLink>}
      </div>
      <p className="creative-intro">I use Blender to build places you can visit in a browser. One island tells a story through the objects you touch. Five others tell stories from Indonesia.</p>
      <ProjectGrid projects={creative} />
    </section>
  );
}
