import { ArrowUpRight } from 'lucide-react';
import { allProjects } from '../data';
import { PageLink } from './PageLink';
import ProjectArt from './ProjectArt';
import ProjectMedia from './ProjectMedia';
import ProjectGrid from './ProjectGrid';

function BriefExample() {
  return (
    <div className="brief-example">
      <div>Feature brief <span>Example</span></div>
      <p>“Let shoppers retry a failed payment without losing their cart.”</p>
      <div className="brief-paper">
        <div>Payment retries <span>Draft</span></div>
        <p><b>Scope</b> Keep the cart intact after a failed payment.</p>
        <p><b>Edge case</b> The bank takes too long to respond.</p>
        <details>
          <summary>A reviewer’s question</summary>
          <p>How do we prevent a second charge if the first payment is still pending?</p>
        </details>
      </div>
    </div>
  );
}

export default function SelectedProjects() {
  const featured = allProjects.filter(project => project.featured);
  const stories = featured.filter(project => project.homeStory);
  const creative = featured.filter(project => !project.homeStory);

  return (
    <>
      {stories.length > 0 && (
        <section className="home-section stories" aria-labelledby="selected-title">
          <div className="section-heading">
            <h2 id="selected-title">Selected <em>projects</em></h2>
            <PageLink className="text-link" to="/projects">All projects <ArrowUpRight size={17} /></PageLink>
          </div>
          {stories.map(project => (
            <article key={project.slug} data-project-slug={project.slug}>
              <div>
                <p className="product-company">{project.role}</p>
                <h3>{project.title}</h3>
                <p>{project.homeStory}</p>
                <PageLink className="text-link" to={'/projects/' + project.slug}
                  state={{ fromHome: true, sourceSlug: project.slug }}
                  aria-label={'Read the ' + project.title + ' case study'}>
                  Read the case study <ArrowUpRight size={17} />
                </PageLink>
              </div>
              <ProjectMedia className={project.slug === 'prdify' ? 'story-brief' : 'story-art'} slug={project.slug}>
                {project.slug === 'prdify' ? <BriefExample /> : <ProjectArt project={project} />}
              </ProjectMedia>
            </article>
          ))}
        </section>
      )}
      {creative.length > 0 && (
        <section className="home-section creative" aria-labelledby="creative-title">
          <div className="section-heading">
            <h2 id="creative-title">Creative <em>work</em></h2>
            {!stories.length && <PageLink className="text-link" to="/projects">All projects <ArrowUpRight size={17} /></PageLink>}
          </div>
          <ProjectGrid projects={creative} />
        </section>
      )}
    </>
  );
}
