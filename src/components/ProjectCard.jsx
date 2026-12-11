import { ExternalLink } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <article className="tool-card stagger-item">
      <div className="card-preview">
        {project.thumb && (
          <img src={project.thumb} alt={project.name} loading="lazy" decoding="async" />
        )}
      </div>
      <div className="card-body">
        <div className="card-title-row">
          <h3 className="card-title">{project.name}</h3>
        </div>
        <p className="card-description">{project.desc}</p>
        <div className="card-links">
          <a
            href={project.url}
            aria-label={'Open ' + project.name + ' live app'}
            target="_blank"
            rel="noopener noreferrer"
            className="card-link card-link--live"
          >
            <ExternalLink size={13} strokeWidth={2} aria-hidden="true" />
            Live App
          </a>
          {project.github && (
            <a
              href={project.github}
              aria-label={project.name + ' on GitHub'}
              target="_blank"
              rel="noopener noreferrer"
              className="card-link"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
