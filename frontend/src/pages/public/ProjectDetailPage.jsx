import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { api } from '../../api';
import PublicLayout from '../../components/layout/PublicLayout';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const API_BASE = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProject(slug)
      .then((res) => setProject(res.data.data))
      .catch(() => setProject(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const technologies = project
    ? (Array.isArray(project.technologies) ? project.technologies : JSON.parse(project.technologies || '[]'))
    : [];

  const features = project
    ? (Array.isArray(project.features) ? project.features : JSON.parse(project.features || '[]'))
    : [];

  return (
    <PublicLayout>
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-20">
        <Link to="/#projects" className="inline-flex items-center gap-2 text-text-secondary hover:text-accent-cyan mb-8 transition-colors">
          <ArrowLeft size={18} /> Back to Projects
        </Link>

        {loading ? (
          <LoadingSpinner size="lg" />
        ) : !project ? (
          <p className="text-text-secondary">Project not found.</p>
        ) : (
          <>
            {/* Header */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs text-text-secondary uppercase tracking-wide">{project.category}</span>
                {project.status === 'in_progress' && (
                  <span className="text-xs bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20 rounded-full px-2 py-0.5">
                    In Progress
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">{project.title}</h1>
              <p className="text-text-secondary text-lg leading-relaxed mb-6">{project.description}</p>

              <div className="flex gap-4">
                {project.live_url && (
                  <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    Live Demo <ExternalLink size={16} />
                  </a>
                )}
                {project.github_url && (
                  <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="btn-outline">
                    View Code <Github size={16} />
                  </a>
                )}
              </div>
            </div>

            {/* Thumbnail */}
            {project.thumbnail && (
              <div className="rounded-xl overflow-hidden mb-10 border border-white/5">
                <img src={`${API_BASE}/uploads/projects/${project.thumbnail}`} alt={project.title} className="w-full" />
              </div>
            )}

            {/* Technologies */}
            {technologies.length > 0 && (
              <div className="card mb-6">
                <h2 className="text-lg font-semibold text-text-primary mb-4">Technologies Used</h2>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span key={tech} className="text-sm bg-bg-primary text-accent-cyan border border-accent-cyan/20 rounded px-3 py-1">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Key features */}
            {features.length > 0 && (
              <div className="card mb-6">
                <h2 className="text-lg font-semibold text-text-primary mb-4">Key Features</h2>
                <ul className="space-y-2">
                  {features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-text-secondary">
                      <span className="text-accent-cyan mt-1">▹</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Screenshots */}
            {project.images?.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-text-primary mb-4">Screenshots</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {project.images.map((img) => (
                    <div key={img.id} className="rounded-xl overflow-hidden border border-white/5">
                      <img src={`${API_BASE}/uploads/projects/${img.image_path}`} alt={img.caption || project.title} className="w-full" />
                      {img.caption && <p className="text-text-secondary text-sm text-center py-2">{img.caption}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </PublicLayout>
  );
}
