import { ChevronDown } from 'lucide-react';
import { groupCompanies } from '../data';

function Role({ entry, expanded }) {
  const { spotlight } = entry;
  const achievements = [
    spotlight?.summary && [spotlight.title, spotlight.summary].filter(Boolean).join('. '),
    ...entry.bullets,
    spotlight?.award && [spotlight.award, spotlight.awardDetail].filter(Boolean).join(' · '),
    spotlight?.teamResult && [spotlight.teamResult, spotlight.teamDetail].filter(Boolean).join('. '),
    spotlight?.youngEagle && [spotlight.youngEagle, spotlight.youngEagleDetail].filter(Boolean).join('. '),
  ].filter(Boolean);

  return (
    <details className="position" open={expanded}>
      <summary>
        <span className="position-name">{entry.role}</span>
        <span className="dates">{entry.period}</span>
        <ChevronDown size={18} aria-hidden="true" />
      </summary>
      <ul className="bullets">
        {achievements.map((bullet, index) => (
          <li key={index}>
            {bullet.split(/(\bP[01]\b|\b\d+(?:[.,]\d+)*[MK]?\b[+%]?)/g).map((part, i) =>
              i % 2 ? <strong key={i}>{part}</strong> : part
            )}
          </li>
        ))}
      </ul>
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
              <h2>{first.company}</h2>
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
