import { useSearchParams } from 'react-router-dom';
import { Github, Search } from 'lucide-react';
import { allProjects, profile } from '../data';
import ProjectGrid from '../components/ProjectGrid';

const categories = [...new Set(allProjects.map(p => p.category).filter(Boolean))];
const tags = [...new Set(allProjects.flatMap(project => project.tags))].sort();

export default function ProjectsPage() {
  const [search, setSearch] = useSearchParams();
  const filter = search.get('tag') || '';
  const query = search.get('q') || '';
  const category = search.get('category') || '';
  function update(key, value) {
    const params = new URLSearchParams(search);
    if (value) params.set(key, value);
    else params.delete(key);
    setSearch(params, { replace: true, preventScrollReset: true });
  }
  const visible = allProjects.filter(project =>
    (!category || project.category === category) && (!filter || project.tags.includes(filter)) &&
    [project.title, project.description, project.subtitle, project.role, project.category, project.scope, project.challengeTitle, ...project.tags].filter(Boolean)
      .some(text => text.toLowerCase().includes(query.trim().toLowerCase()))
  );

  return (
    <section className="page">
      <div className="section-heading">
        <h1>My <em>projects</em></h1>
        <a className="text-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
      </div>
      <div className="filters project-filters" role="group" aria-label="Project topics">
        {['', ...categories].map(topic => (
          <button key={topic} aria-pressed={topic === category} onClick={() => update('category', topic)}>
            {topic || 'All'}
          </button>
        ))}
      </div>
      <div className="search-bar">
        <label>
          <Search size={18} />
          <input type="search" placeholder="Search by project, role or topic" aria-label="Search projects" value={query}
            onChange={event => update('q', event.target.value)} />
        </label>
        <select value={filter} onChange={event => update('tag', event.target.value)} aria-label="Filter by tag">
          <option value="">All tags</option>
          {tags.map(tag => <option key={tag}>{tag}</option>)}
        </select>
      </div>
      <div className="flow-description" role="status">{visible.length} matching projects</div>
      {visible.length ? <ProjectGrid projects={visible} /> : (
        <p role="status">No matching projects. <button className="text-link"
          onClick={() => setSearch({}, { replace: true, preventScrollReset: true })}>Clear filters</button></p>
      )}
    </section>
  );
}
