import { useMemo, useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import { projects, projectCategories } from '../data/projects';

export default function ProjectsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter(
      (project) =>
        (category === 'All' || project.cats.includes(category)) &&
        (!normalized ||
          project.name.toLowerCase().includes(normalized) ||
          project.desc.toLowerCase().includes(normalized))
    );
  }, [query, category]);

  return (
    <div className="container">
      <div className="section page-section project-section">
        <h2>Projects</h2>
        <div className="controls controls-anim">
          <div className="search-wrap">
            <input
              type="text"
              placeholder="Search tools..."
              aria-label="Search tools"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="filters" role="group" aria-label="Filter by category">
            {projectCategories.map((c) => (
              <button
                type="button"
                key={c}
                className={'filter-btn' + (category === c ? ' active' : '')}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="grid project-grid">
          {filtered.length > 0 ? (
            filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : (
            <div className="empty">
              <h3>No tools found</h3>
              <p>Try a different search term or category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
