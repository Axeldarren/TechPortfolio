import PageTitle from '../components/PageTitle';
import { useSearchParams } from 'react-router-dom';
import { Github, Search } from 'lucide-react';
import { allProjects, profile } from '../data';
import ProjectGrid from '../components/ProjectGrid';

const tags = [...new Set(allProjects.flatMap(project => project.tags))].sort();

export default function ProjectsPage() {
  const [search, setSearch] = useSearchParams();
  const filter = search.get('tag') || '';
  const query = search.get('q') || '';
  function update(key, value) {
    const params = new URLSearchParams(search);
    if (value) params.set(key, value);
    else params.delete(key);
    setSearch(params, { replace: true });
  }
  const visible = allProjects.filter(project =>
    (!filter || project.tags.includes(filter)) &&
    [project.title, project.description, project.subtitle, ...project.tags]
      .some(text => text.toLowerCase().includes(query.trim().toLowerCase()))
  );

  return (
    <section className="page">
      <div className="section-heading">
        <PageTitle path="/projects">Projects</PageTitle>
        <a className="text-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
      </div>
      <div className="search-bar">
        <label>
          <Search size={18} />
          <input type="search" placeholder="Search projects" aria-label="Search projects" value={query}
            onChange={event => update('q', event.target.value)} />
        </label>
        <select value={filter} onChange={event => update('tag', event.target.value)} aria-label="Filter by tag">
          <option value="">All tags</option>
          {tags.map(tag => <option key={tag}>{tag}</option>)}
        </select>
      </div>
      {visible.length ? <ProjectGrid projects={visible} /> : (
        <p role="status">No matching projects. <button className="text-link"
          onClick={() => setSearch({}, { replace: true })}>Clear filters</button></p>
      )}
    </section>
  );
}
