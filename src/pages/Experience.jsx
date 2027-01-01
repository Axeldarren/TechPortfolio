import { useSearchParams } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { experiences, profile, typeLabels } from '../data';
import ExperienceList from '../components/ExperienceList';
import './experience.css';

export default function ExperiencePage() {
  const [search, setSearch] = useSearchParams();
  const company = experiences.find(role => role.company === search.get('company'))?.company;
  const types = ['all', ...new Set(experiences.map(role => role.type))];
  const filter = types.includes(search.get('field')) ? search.get('field') : 'all';
  const visible = experiences.filter(entry => company
    ? entry.company === company
    : filter === 'all' || entry.type === filter);

  return (
    <section className="page">
      <div className="section-heading">
        <h1>My <em>experience</em></h1>
        <a href={profile.cv} className="text-link" target="_blank" rel="noreferrer"><FileText size={17} /> View CV</a>
      </div>
      <p className="experience-intro">I built approval tools for a finance team, worked on an Indonesian AI assistant, and now help decide what the GT Series should do next.</p>
      <div className="filters" role="group" aria-label="Filter by field">
        {types.map(type => (
          <button key={type} aria-pressed={!company && filter === type} onClick={() => setSearch(type === 'all' ? {} : { field: type }, { preventScrollReset: true })}>
            {type === 'all' ? 'All' : typeLabels[type]}
          </button>
        ))}
      </div>
      <ExperienceList key={company || filter} items={visible} expandAll={Boolean(company)} />
    </section>
  );
}
