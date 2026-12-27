import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { api, adminApi } from '../../api';
import AdminLayout from '../../components/layout/AdminLayout';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const EMPTY = { organization: '', job_title: '', start_date: '', end_date: '', is_current: false, responsibilities: '', achievements: '', description: '', display_order: 0 };

export default function ExperiencePage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => { fetchItems(); }, []);

  async function fetchItems() {
    try {
      const res = await api.getExperiences();
      setItems(res.data.data || []);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (editing) {
        await adminApi.updateExperience(editing.id, form);
      } else {
        await adminApi.createExperience(form);
      }
      setForm(EMPTY);
      setEditing(null);
      setShowForm(false);
      setMessage('Experience saved.');
      fetchItems();
    } catch {
      setMessage('Failed to save.');
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this experience?')) return;
    await adminApi.deleteExperience(id);
    fetchItems();
  }

  function handleEdit(item) {
    setEditing(item);
    setForm({ ...item, is_current: Boolean(item.is_current), start_date: item.start_date?.slice(0, 10) || '', end_date: item.end_date?.slice(0, 10) || '' });
    setShowForm(true);
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-text-primary">Experience</h2>
        <button onClick={() => { setEditing(null); setForm(EMPTY); setShowForm(true); }} className="btn-primary text-sm py-2">
          <Plus size={16} /> Add Experience
        </button>
      </div>

      {showForm && (
        <div className="card mb-8 max-w-2xl">
          <h3 className="text-lg font-semibold text-text-primary mb-5">{editing ? 'Edit' : 'Add'} Experience</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} placeholder="Organization *" required className="input-field" />
            <input type="text" value={form.job_title} onChange={(e) => setForm({ ...form, job_title: e.target.value })} placeholder="Job Title *" required className="input-field" />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-text-secondary mb-1">Start Date</label>
                <input type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="block text-xs text-text-secondary mb-1">End Date</label>
                <input type="date" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} disabled={form.is_current} className="input-field" />
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
              <input type="checkbox" checked={form.is_current} onChange={(e) => setForm({ ...form, is_current: e.target.checked })} className="accent-accent-cyan" />
              Currently working here
            </label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" rows={3} className="input-field resize-none" />
            <textarea value={form.responsibilities} onChange={(e) => setForm({ ...form, responsibilities: e.target.value })} placeholder="Responsibilities" rows={3} className="input-field resize-none" />
            <textarea value={form.achievements} onChange={(e) => setForm({ ...form, achievements: e.target.value })} placeholder="Achievements" rows={3} className="input-field resize-none" />
            {message && <p className="text-accent-green text-sm">{message}</p>}
            <div className="flex gap-3">
              <button type="submit" className="btn-primary text-sm py-2">Save</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-outline text-sm py-2">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {loading ? <LoadingSpinner /> : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="card flex items-start justify-between gap-4">
              <div>
                <h3 className="text-text-primary font-semibold">{item.job_title}</h3>
                <p className="text-accent-cyan text-sm">{item.organization}</p>
                {item.description && <p className="text-text-secondary text-sm mt-2">{item.description}</p>}
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => handleEdit(item)} className="p-1.5 text-text-secondary hover:text-accent-cyan transition-colors"><Pencil size={16} /></button>
                <button onClick={() => handleDelete(item.id)} className="p-1.5 text-text-secondary hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
          {items.length === 0 && <p className="text-text-secondary">No experience entries yet.</p>}
        </div>
      )}
    </AdminLayout>
  );
}
