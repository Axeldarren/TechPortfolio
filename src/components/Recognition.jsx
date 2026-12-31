import { Award, ChevronDown, Feather, Star, Trophy } from 'lucide-react';
import './recognition.css';

const icons = { trophy: Trophy, feather: Feather, star: Star };

export default function Recognition({ groups, collapsible = false }) {
  const events = groups?.filter(group => group.awards?.length);
  if (!events?.length) return null;

  const details = (
    <div className="award-groups">
      {events.map(({ event, awards }) => (
        <section key={event} style={{ flexGrow: awards.length }}>
          <h3>{event}</h3>
          <dl>
            {awards.map(({ title, detail, icon }) => {
              const Icon = icons[icon] || Award;
              return (
                <div key={title}>
                  <dt><Icon size={21} aria-hidden="true" />{title}</dt>
                  <dd>{detail}</dd>
                </div>
              );
            })}
          </dl>
        </section>
      ))}
    </div>
  );

  if (!collapsible) return details;

  const titles = events.flatMap(group => group.awards.map(award => award.title));
  return (
    <details className="role-awards">
      <summary>
        <Award size={18} aria-hidden="true" />
        <span>{titles.join(' · ')}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      {details}
    </details>
  );
}
