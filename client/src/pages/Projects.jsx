import { useState, useEffect, useMemo } from 'react';
import { fetchProjects, normalizeTechStack } from '../api';
import ProjectCard from '../components/ProjectCard';
import Skeleton from '../components/Skeleton';
import { SkeletonBlock } from '../components/Skeleton';
import ErrorState from '../components/ErrorState';

/* ---------- Placeholder content (shown when API is unavailable) ---------- */
const PLACEHOLDER_PROJECTS = [
  {
    id: 'proj-paoz-victory',
    title: 'PAOZ Victory Tabernacle Chikanga',
    description:
      'A single-page church website showcasing a modern frontend built with React.js. Features a clean, responsive design for the Victory Tabernacle Chikanga congregation.',
    tech_stack: ['React', 'PostgreSQL'],
    cover_image: '/images/paozsite.png',
    live_url: 'https://paoz-victory-tabernacle-chikanga.pages.dev/',
    repo_url: 'https://github.com/Takunda1490/PAOZ-Victory-Chikanga',
  },
  {
    id: 'proj-gg-accommodation',
    title: 'GG Accommodation',
    description:
      'A real estate management system demonstrating OOP principles using C# and ASP.NET on the backend with a React frontend. Built using clean architecture principles.',
    tech_stack: ['React', 'C#', 'ASP.NET', 'PostgreSQL'],
    cover_image: '/images/ggaccommsite.png',
    live_url: 'https://ggaccommodation.pages.dev/',
    repo_url: 'https://github.com/Takunda1490/GG-Accommodation-Real-Estate',
  },
];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [usePlaceholder, setUsePlaceholder] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await fetchProjects();
        if (!cancelled) {
          if (data && data.length > 0) {
            setProjects(data);
            setUsePlaceholder(false);
          } else {
            setProjects(PLACEHOLDER_PROJECTS);
            setUsePlaceholder(true);
          }
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setUsePlaceholder(true);
          setProjects(PLACEHOLDER_PROJECTS);
          setError(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  // Build the unique list of tech stack values across all projects for filters.
  const allTech = useMemo(() => {
    const techs = new Set(['All']);
    for (const project of projects) {
      for (const tech of normalizeTechStack(project.tech_stack)) {
        techs.add(tech);
      }
    }
    return [...techs];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) =>
      normalizeTechStack(p.tech_stack).includes(activeFilter)
    );
  }, [projects, activeFilter]);

    if (loading) {
      return (
        <section className="page projects">
          <div className="container">
            <h2>Projects</h2>
            <p className="projects-intro">
              A selection of my work. Use the filters to narrow by tech stack.
            </p>
            <div className="skeleton-project-filters">
              {[0, 1, 2, 3].map((i) => (
                <SkeletonBlock key={i} className="skeleton-filter-chip" />
              ))}
            </div>
            <div className="projects-grid projects-grid-loading">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="project-card project-card-skeleton">
                  <div className="project-card-image">
                    <SkeletonBlock width="100%" height={240} />
                  </div>
                  <div className="project-card-content">
                    <SkeletonBlock width="60%" height={20} />
                    <div className="tech-stack-skeleton">
                      {[0, 1, 2].map((j) => (
                        <SkeletonBlock key={j} width="40%" height={16} />
                      ))}
                    </div>
                    <div className="project-card-links-loading">
                      <SkeletonBlock width="50px" height={28} />
                      <SkeletonBlock width="55px" height={28} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

  if (error && !usePlaceholder) {
    return (
      <section className="page projects">
        <div className="container">
          <h2>Projects</h2>
          <ErrorState message={error} />
        </div>
      </section>
    );
  }

  const activeProjects = filteredProjects.length
    ? filteredProjects
    : projects.length
    ? []
    : null;

  return (
    <section className="projects">
      <div className="container">
        <h2>Projects</h2>
        <p className="projects-intro">
          A selection of my work. Use the filters to narrow by tech stack.
        </p>

        <div className="project-filters">
          {allTech.map((tech) => (
            <button
              key={tech}
              type="button"
              className={`filter-chip ${activeFilter === tech ? 'active' : ''}`}
              onClick={() => setActiveFilter(tech)}
              aria-pressed={activeFilter === tech}
            >
              {tech}
            </button>
          ))}
        </div>

        {projects.length === 0 ? (
          <div className="empty-state">
            <p>No projects found.</p>
            {activeFilter !== 'All' && (
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setActiveFilter('All')}
              >
                Show all projects
              </button>
            )}
          </div>
        ) : (
          <div className="projects-grid">
            {activeProjects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

