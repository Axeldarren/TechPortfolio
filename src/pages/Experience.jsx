import { useState } from 'react';
import { FileText } from 'lucide-react';
import { experiences, profile, typeLabels } from '../data';
import ExperienceList from '../components/ExperienceList';

export default function ExperiencePage() {
  const [filter, setFilter] = useState('all');
  const types = ['all', ...new Set(experiences.map(role => role.type))];
  const visible = filter === 'all' ? experiences : experiences.filter(entry => entry.type === filter);

  return (
    <section className="page">
      <div className="section-heading">
        <h1>Experience</h1>
        <a href={profile.cv} className="text-link" target="_blank" rel="noreferrer"><FileText size={17} /> View CV</a>
      </div>
      <div className="filters" role="group" aria-label="Filter by field">
        {types.map(type => (
          <button key={type} aria-pressed={filter === type} onClick={() => setFilter(type)}>
            {type === 'all' ? 'All' : typeLabels[type]}
          </button>
        ))}
      </div>
      <ExperienceList items={visible} />
    </section>
  );
}
