import { useEffect, useState } from 'react';
import { Save, Upload, Trash2 } from 'lucide-react';
import { api, adminApi } from '../../api';
import AdminLayout from '../../components/layout/AdminLayout';

const API_BASE = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

export default function AboutPage() {
  const [form, setForm] = useState({ full_name: '', professional_title: '', bio: '', career_objectives: '' });
  const [profileFile, setProfileFile] = useState(null);
  const [cvFile, setCvFile] = useState(null);
  const [currentData, setCurrentData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.getAbout().then((res) => {
      const data = res.data.data;
      setCurrentData(data);
      if (data) setForm({
        full_name: data.full_name || '',
        professional_title: data.professional_title || '',
        bio: data.bio || '',
        career_objectives: data.career_objectives || '',
      });
    });
  }, []);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    if (profileFile) formData.append('profile_image', profileFile);

    try {
      await adminApi.updateAbout(formData);
      setMessage('About section updated.');
      setProfileFile(null);
    } catch {
      setMessage('Failed to save.');
    } finally {
      setSaving(false);
    }
  }

  async function handleUploadCV() {
    if (!cvFile) return;
    const formData = new FormData();
    formData.append('cv', cvFile);
    try {
      await adminApi.uploadCV(formData);
      setMessage('CV uploaded.');
      setCvFile(null);
    } catch {
      setMessage('CV upload failed.');
    }
  }

  async function handleDeleteCV() {
    if (!confirm('Remove CV?')) return;
    await adminApi.deleteCV();
    setCurrentData({ ...currentData, cv_file: null });
    setMessage('CV removed.');
  }

  return (
    <AdminLayout>
      <h2 className="text-2xl font-bold text-text-primary mb-6">About Me</h2>

      <form onSubmit={handleSave} className="card max-w-2xl space-y-5 mb-8">
        {/* Profile image preview */}
        <div className="flex items-center gap-6 mb-2">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-bg-primary border border-white/10">
            {currentData?.profile_image ? (
              <img src={`${API_BASE}/uploads/profile/${currentData.profile_image}`} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-text-secondary/30 text-xs">No photo</div>
            )}
          </div>
          <div>
            <p className="text-sm text-text-secondary mb-2">Profile Photo</p>
            <input type="file" accept="image/jpeg,image/png,image/webp"
              onChange={(e) => setProfileFile(e.target.files[0])}
              className="text-sm text-text-secondary" />
            {profileFile && <p className="text-xs text-accent-cyan mt-1">{profileFile.name}</p>}
          </div>
        </div>

        <Field label="Full Name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
        <Field label="Professional Title" value={form.professional_title} onChange={(e) => setForm({ ...form, professional_title: e.target.value })} />
        <Field label="Bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} textarea rows={5} />
        <Field label="Career Objectives" value={form.career_objectives} onChange={(e) => setForm({ ...form, career_objectives: e.target.value })} textarea rows={3} />

        {message && <p className={`text-sm ${message.includes('success') || message.includes('updated') ? 'text-accent-green' : 'text-red-400'}`}>{message}</p>}

        <button type="submit" disabled={saving} className="btn-primary">
          <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>

      {/* CV management */}
      <div className="card max-w-2xl">
        <h3 className="text-lg font-semibold text-text-primary mb-4">CV / Resume</h3>
        {currentData?.cv_file ? (
          <div className="flex items-center justify-between p-4 bg-bg-primary rounded-lg border border-white/5">
            <span className="text-text-secondary text-sm">{currentData.cv_file}</span>
            <div className="flex gap-2">
              <a href={`${API_BASE}/uploads/cv/${currentData.cv_file}`} download
                className="btn-outline text-sm py-1.5 px-3">Download</a>
              <button onClick={handleDeleteCV}
                className="p-2 rounded-lg border border-white/10 text-red-400 hover:border-red-400 transition-all">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ) : (
          <p className="text-text-secondary text-sm mb-4">No CV uploaded.</p>
        )}

        <div className="mt-4 flex items-center gap-4">
          <input type="file" accept="application/pdf"
            onChange={(e) => setCvFile(e.target.files[0])}
            className="text-sm text-text-secondary" />
          <button type="button" onClick={handleUploadCV} disabled={!cvFile} className="btn-primary text-sm py-2">
            <Upload size={16} /> Upload PDF
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}

function Field({ label, value, onChange, textarea, rows }) {
  return (
    <div>
      <label className="block text-sm text-text-secondary mb-2">{label}</label>
      {textarea ? (
        <textarea value={value} onChange={onChange} rows={rows || 3} className="input-field resize-none" />
      ) : (
        <input type="text" value={value} onChange={onChange} className="input-field" />
      )}
    </div>
  );
}
