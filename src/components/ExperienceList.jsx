import { ChevronDown } from 'lucide-react';

// Keep separate roles at the same company together, in the order set in the editor.
function groupCompanies(items) {
  const companies = new Map();
  for (const role of items) {
    const key = role.company.trim().toLowerCase();
    if (!companies.has(key)) companies.set(key, []);
    companies.get(key).push(role);
  }
  return Array.from(companies.values());
}

function Role({ entry, expanded }) {
  return (
    <details className="position" open={expanded}>
      <summary>
        <span className="position-name">{entry.role}</span>
        <span className="dates">{entry.period}</span>
        <ChevronDown size={18} aria-hidden="true" />
      </summary>
      <ul className="bullets">
        {entry.bullets.map((bullet, index) => (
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

export default function ExperienceList({ items, preview = false }) {
  const groups = groupCompanies(items);
  const visible = preview ? groups.slice(0, 3) : groups;

  return (
    <div className="companies">
      {visible.map(roles => {
        const first = roles[0];
        const locations = [...new Set(roles.flatMap(e => e.location.split(' | ')))];
        return (
          <article className="company" key={first.company}>
            <div className="company-logo" aria-hidden="true">
              {first.logo ? <img src={first.logo} alt="" /> : first.company[0]}
            </div>
            <div>
              <h3>{first.company}</h3>
              <p className="company-location">
                {locations.map(location => <span key={location}>{location}</span>)}
              </p>
              {!preview && <p className="company-about">{first.about}</p>}
              <div className={roles.length > 1 ? 'progression' : ''}>
                {roles.map(entry => (
                  <Role key={entry.id} entry={entry} expanded={!preview && roles.some(role => role.current)} />
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
