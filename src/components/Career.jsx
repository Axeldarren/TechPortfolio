import { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { PageLink } from './PageLink';
import { experiences, groupCompanies, profile } from '../data';

function CompanyHistory({ positions }) {
  const [latest, ...earlier] = positions;
  const { id, logo, company, current } = latest;
  const [expanded, setExpanded] = useState(Boolean(current));
  const panel = 'history-' + id;
  return (
    <article className="career-entry">
      <h3>
        <button type="button" aria-expanded={expanded} aria-controls={panel}
          onClick={() => setExpanded(!expanded)}>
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
          <p>{latest.highlight || latest.bullets?.[0]}</p>
          {earlier.map(item => (
            <div className="career-role" key={item.id}>
              <div><strong>{item.role}</strong><span>{item.period}</span></div>
              <p>{item.highlight || item.bullets?.[0]}</p>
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
