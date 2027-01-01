import { ArrowUpRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { PageLink } from './PageLink';
import ProjectArt from './ProjectArt';
import ProjectMedia from './ProjectMedia';

export default function ProjectGrid({ projects }) {
  const { pathname, search } = useLocation();

  return (
    <div className="project-grid">
      {projects.map(project => (
        <article key={project.slug} className="project" data-project-slug={project.slug}>
          <ProjectMedia className="cover" slug={project.slug}>
            <ProjectArt project={project} />
          </ProjectMedia>
          <div className="project-copy">
            <h3>
              <PageLink to={'/projects/' + project.slug}
                state={{ fromHome: pathname === '/', filters: search, sourceSlug: project.slug }}>
                {project.title} <ArrowUpRight size={22} aria-hidden="true" />
              </PageLink>
            </h3>
            {pathname === '/projects' && project.role && <span className="project-role">{project.role}</span>}
            <p>{project.description}</p>
            <div className="tags">{project.tags.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div>
          </div>
        </article>
      ))}
    </div>
  );
}
