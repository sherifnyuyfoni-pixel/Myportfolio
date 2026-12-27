import { useEffect, useState } from 'react';
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../../../api';
import SectionWrapper from '../../../components/ui/SectionWrapper';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const API_BASE = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';
const CARDS_PER_PAGE = 6;

export default function ProjectsSection() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);

  useEffect(() => {
    api.getProjects()
      .then((res) => setProjects(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  const totalPages = Math.ceil(projects.length / CARDS_PER_PAGE);
  const visible = projects.slice(page * CARDS_PER_PAGE, (page + 1) * CARDS_PER_PAGE);

  return (
    <SectionWrapper id="projects">
      <div className="text-center mb-12">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">Things I've built</p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : projects.length === 0 ? (
        <p className="text-center text-text-secondary">No projects published yet.</p>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {/* Carousel controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="p-2 rounded-lg border border-white/10 text-text-secondary hover:border-accent-cyan hover:text-accent-cyan disabled:opacity-30 transition-all"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="text-text-secondary text-sm">{page + 1} / {totalPages}</span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page === totalPages - 1}
                className="p-2 rounded-lg border border-white/10 text-text-secondary hover:border-accent-cyan hover:text-accent-cyan disabled:opacity-30 transition-all"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </>
      )}
    </SectionWrapper>
  );
}

function ProjectCard({ project }) {
  const technologies = Array.isArray(project.technologies)
    ? project.technologies
    : JSON.parse(project.technologies || '[]');

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="card hover:border-accent-cyan/30 hover:-translate-y-1 transition-all duration-300 flex flex-col group"
    >
      {/* Thumbnail */}
      <div className="h-44 rounded-lg overflow-hidden mb-5 bg-bg-primary">
        {project.thumbnail ? (
          <img
            src={`${API_BASE}/uploads/projects/${project.thumbnail}`}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-text-secondary/30">
            <span className="text-4xl font-bold">SsN</span>
          </div>
        )}
      </div>

      {/* Meta */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-text-secondary uppercase tracking-wide">{project.category}</span>
        {project.status === 'in_progress' && (
          <span className="text-xs bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20 rounded-full px-2 py-0.5">
            In Progress
          </span>
        )}
      </div>

      <h3 className="text-text-primary font-semibold text-lg mb-2 group-hover:text-accent-cyan transition-colors">
        {project.title}
      </h3>
      <p className="text-text-secondary text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
        {project.description}
      </p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {technologies.slice(0, 4).map((tech) => (
          <span key={tech} className="text-xs bg-bg-primary text-text-secondary border border-white/5 rounded px-2 py-0.5">
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-3 mt-auto" onClick={(e) => e.preventDefault()}>
        {project.live_url && (
          <a href={project.live_url} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-accent-cyan transition-colors">
            <ExternalLink size={14} /> Live
          </a>
        )}
        {project.github_url && (
          <a href={project.github_url} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-accent-cyan transition-colors">
            <Github size={14} /> Code
          </a>
        )}
      </div>
    </Link>
  );
}
