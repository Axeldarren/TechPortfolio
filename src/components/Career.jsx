import { useOutletContext } from 'react-router-dom';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { PageLink } from './PageLink';
import { allProjects, experiences, groupCompanies, profile } from '../data';

function Highlight({ role }) {
  const project = allProjects.find(item => item.slug === role.projectSlug);
  return (
    <p data-career-case={role.projectSlug}>
      {role.highlight || role.bullets?.[0]}{' '}
      {project && <PageLink to={'/projects/' + project.slug}
        state={{ fromCareer: true, sourceSlug: project.slug }}>
        {project.title} <span aria-hidden="true">↗</span>
      </PageLink>}
    </p>
  );
}

function CompanyHistory({ positions }) {
  const [latest, ...earlier] = positions;
  const { id, logo, company, current } = latest;
  const { careerPanels, setCareerPanels } = useOutletContext();
  const expanded = careerPanels[id] ?? Boolean(current);
  const panel = 'history-' + id;
  return (
    <article className="career-entry">
      <h3>
        <button type="button" aria-expanded={expanded} aria-controls={panel}
          onClick={() => setCareerPanels({ ...careerPanels, [id]: !expanded })}>
          <span className="company-logo">{logo ? <img src={logo} alt="" /> : company[0]}</span>
          <span>{company}</span>
          {expanded ? <Minus size={20} /> : <Plus size={20} />}
        </button>
      </h3>
      <div className="career-role">
        <div><strong>{latest.role}</strong><span>{latest.period}</span></div>
      </div>
      <div className="career-panel" id={panel} inert={!expanded}>
        <div>
          <Highlight role={latest} />
          {earlier.map(item => (
            <div className="career-role" key={item.id}>
              <div><strong>{item.role}</strong><span>{item.period}</span></div>
              <Highlight role={item} />
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Career() {
  return (
    <section className="career home-section" id="experience" tabIndex={-1} aria-labelledby="career-heading">
      <div>
        <h2 id="career-heading">Experience</h2>
        <p>{profile.careerIntro}</p>
        <PageLink className="text-link" to="/experience">Full experience <ArrowRight size={17} /></PageLink>
      </div>
      <div>
        {groupCompanies(experiences).slice(0, 3).map(positions =>
          <CompanyHistory key={positions[0].company} positions={positions} />
        )}
      </div>
    </section>
  );
}
