import { useState } from 'react';
import { Github, Search } from 'lucide-react';
import { allProjects, profile } from '../data';
import ProjectGrid from '../components/ProjectGrid';

const tags = [...new Set(allProjects.flatMap(project => project.tags))].sort();

export default function ProjectsPage() {
  const [filter, setFilter] = useState('');
  const [query, setQuery] = useState('');
  const visible = allProjects.filter(project =>
    (!filter || project.tags.includes(filter)) &&
    [project.title, project.description, project.subtitle, ...project.tags]
      .some(text => text.toLowerCase().includes(query.trim().toLowerCase()))
  );

  return (
    <section className="page">
      <div className="section-heading">
        <h1>Projects</h1>
        <a className="text-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
      </div>
      <div className="search-bar">
        <label>
          <Search size={18} />
          <input type="search" placeholder="Search projects" aria-label="Search projects" value={query}
            onChange={event => setQuery(event.target.value)} />
        </label>
        <select value={filter} onChange={event => setFilter(event.target.value)} aria-label="Filter by tag">
          <option value="">All tags</option>
          {tags.map(tag => <option key={tag}>{tag}</option>)}
        </select>
      </div>
      {visible.length ? <ProjectGrid projects={visible} /> : (
        <p role="status">No matching projects. <button className="text-link"
          onClick={() => { setFilter(''); setQuery(''); }}>Clear filters</button></p>
      )}
    </section>
  );
}
