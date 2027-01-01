import { ChevronDown } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { PageLink } from './PageLink';
import { allProjects, groupCompanies } from '../data';
import Recognition from './Recognition';

function Role({ entry, expanded }) {
  const { search, state } = useLocation();
  const project = allProjects.find(item => item.slug === entry.projectSlug);
  const returned = project && project.slug === state?.returnProject;
  return (
    <details className="position" data-project-slug={project?.slug} open={expanded || returned}>
      <summary>
        <span className="position-name">{entry.role}</span>
        <span className="dates">{entry.period}</span>
        <ChevronDown size={18} aria-hidden="true" />
      </summary>
      <ul className="bullets">
        {entry.bullets.slice(0, 3).map((bullet, index) => (
          <li key={index}>
            {bullet.split(/(\bP[01]\b|\b\d+(?:[.,]\d+)*[MK]?\b[+%]?)/g).map((part, i) =>
              i % 2 ? <strong key={i}>{part}</strong> : part
            )}
          </li>
        ))}
      </ul>
      {project && (
        <PageLink className="text-link role-case" to={'/projects/' + project.slug}
          state={{ fromExperience: true, filters: search, sourceSlug: project.slug }}>
          Read the {project.title} case study <span aria-hidden="true">→</span>
        </PageLink>
      )}
      <Recognition groups={entry.spotlight?.recognition} collapsible />
    </details>
  );
}

export default function ExperienceList({ items, expandAll = false }) {
  return (
    <div className="companies">
      {groupCompanies(items).map(roles => {
        const first = roles[0];
        const locations = [...new Set(roles.flatMap(e => e.location.split(' | ')))];
        return (
          <article className="company" key={first.company}>
            <header>
              <div className="company-logo" aria-hidden="true">
                {first.logo ? <img src={first.logo} alt="" /> : first.company[0]}
              </div>
              <h2>{first.company}{first.shortName && ` (${first.shortName})`}</h2>
              <p className="company-location">{locations.join(' · ')}</p>
              {first.about && <p className="company-about">{first.about}</p>}
            </header>
            <div className={roles.length > 1 ? 'progression' : ''}>
              {roles.map(entry => (
                <Role key={entry.id} entry={entry} expanded={expandAll || Boolean(entry.current)} />
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
