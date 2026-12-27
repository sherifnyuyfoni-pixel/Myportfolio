import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react';
import { adminApi } from '../../api';
import AdminLayout from '../../components/layout/AdminLayout';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const API_BASE = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';
const EMPTY_FORM = {
  title: '', description: '', category: '', role: '',
  live_url: '', github_url: '', status: 'in_progress',
  is_featured: false, is_published: false, technologies: '', features: '',
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [thumbnail, setThumbnail] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => { fetchProjects(); }, []);

  async function fetchProjects() {
    try {
      const res = await adminApi.getAllProjects();
      setProjects(res.data.data || []);
    } finally {
      setLoading(false);
    }
  }

  function openCreate() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setThumbnail(null);
    setShowForm(true);
  }

  function openEdit(project) {
    setEditing(project);
    const techs = Array.isArray(project.technologies)
      ? project.technologies.join(', ')
      : JSON.parse(project.technologies || '[]').join(', ');
    const feats = Array.isArray(project.features)
      ? project.features.join('\n')
      : JSON.parse(project.features || '[]').join('\n');
    setForm({
      ...project,
      technologies: techs,
      features: feats,
      is_featured: Boolean(project.is_featured),
      is_published: Boolean(project.is_published),
    });
    setShowForm(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    const formData = new FormData();
    const technologies = form.technologies.split(',').map((t) => t.trim()).filter(Boolean);
    const features = form.features.split('\n').map((f) => f.trim()).filter(Boolean);

    Object.entries({ ...form, technologies: JSON.stringify(technologies), features: JSON.stringify(features) })
      .forEach(([k, v]) => formData.append(k, v));
    if (thumbnail) formData.append('thumbnail', thumbnail);

    try {
      if (editing) {
        await adminApi.updateProject(editing.id, formData);
      } else {
        await adminApi.createProject(formData);
      }
      setMessage('Project saved.');
      setShowForm(false);
      fetchProjects();
    } catch {
      setMessage('Failed to save project.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this project?')) return;
    await adminApi.deleteProject(id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-text-primary">Projects</h2>
        <button onClick={openCreate} className="btn-primary text-sm py-2">
          <Plus size={16} /> New Project
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="card mb-8 max-w-2xl">
          <h3 className="text-lg font-semibold text-text-primary mb-6">{editing ? 'Edit Project' : 'New Project'}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormField label="Title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <FormField label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} textarea rows={3} />
            <FormField label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            <FormField label="Your Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
            <FormField label="Technologies (comma-separated)" value={form.technologies} onChange={(e) => setForm({ ...form, technologies: e.target.value })} />
            <FormField label="Key Features (one per line)" value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} textarea rows={4} />
            <FormField label="Live URL" value={form.live_url} onChange={(e) => setForm({ ...form, live_url: e.target.value })} />
            <FormField label="GitHub URL" value={form.github_url} onChange={(e) => setForm({ ...form, github_url: e.target.value })} />

            <div>
              <label className="block text-sm text-text-secondary mb-2">Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="input-field">
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-text-secondary mb-2">Thumbnail</label>
              <input type="file" accept="image/jpeg,image/png,image/webp"
                onChange={(e) => setThumbnail(e.target.files[0])}
                className="text-sm text-text-secondary" />
            </div>

            <div className="flex gap-6">
              <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
                <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} className="accent-accent-cyan" />
                Featured
              </label>
              <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
                <input type="checkbox" checked={form.is_published} onChange={(e) => setForm({ ...form, is_published: e.target.checked })} className="accent-accent-cyan" />
                Published
              </label>
            </div>

            {message && <p className={`text-sm ${message.includes('saved') ? 'text-accent-green' : 'text-red-400'}`}>{message}</p>}

            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="btn-primary text-sm py-2">
                {saving ? 'Saving...' : 'Save'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-outline text-sm py-2">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Projects table */}
      {loading ? <LoadingSpinner /> : (
        <div className="card overflow-hidden p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-xs text-text-secondary uppercase tracking-wide p-4">Title</th>
                <th className="text-left text-xs text-text-secondary uppercase tracking-wide p-4 hidden md:table-cell">Status</th>
                <th className="text-left text-xs text-text-secondary uppercase tracking-wide p-4 hidden md:table-cell">Published</th>
                <th className="p-4" />
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <p className="text-text-primary font-medium">{project.title}</p>
                    <p className="text-text-secondary text-xs">{project.category}</p>
                  </td>
                  <td className="p-4 hidden md:table-cell">
                    <span className={`text-xs rounded-full px-2 py-0.5 ${project.status === 'completed' ? 'bg-accent-green/10 text-accent-green' : 'bg-yellow-400/10 text-yellow-400'}`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="p-4 hidden md:table-cell">
                    {project.is_published
                      ? <Eye size={16} className="text-accent-green" />
                      : <EyeOff size={16} className="text-text-secondary" />}
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2 justify-end">
                      <button onClick={() => openEdit(project)} className="p-1.5 text-text-secondary hover:text-accent-cyan transition-colors">
                        <Pencil size={16} />
                      </button>
                      <button onClick={() => handleDelete(project.id)} className="p-1.5 text-text-secondary hover:text-red-400 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {projects.length === 0 && (
            <p className="text-text-secondary text-center py-8">No projects yet.</p>
          )}
        </div>
      )}
    </AdminLayout>
  );
}

function FormField({ label, value, onChange, required, textarea, rows }) {
  return (
    <div>
      <label className="block text-sm text-text-secondary mb-2">{label}</label>
      {textarea ? (
        <textarea value={value || ''} onChange={onChange} rows={rows || 3} className="input-field resize-none" />
      ) : (
        <input type="text" value={value || ''} onChange={onChange} required={required} className="input-field" />
      )}
    </div>
  );
}
