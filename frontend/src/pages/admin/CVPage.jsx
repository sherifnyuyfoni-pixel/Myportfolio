import { useEffect, useState } from 'react';
import { Upload, Trash2, Download } from 'lucide-react';
import { api, adminApi } from '../../api';
import AdminLayout from '../../components/layout/AdminLayout';

const API_BASE = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

export default function CVPage() {
  const [about, setAbout] = useState(null);
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.getAbout().then((res) => setAbout(res.data.data));
  }, []);

  async function handleUpload() {
    if (!file) return;
    const formData = new FormData();
    formData.append('cv', file);
    try {
      await adminApi.uploadCV(formData);
      const res = await api.getAbout();
      setAbout(res.data.data);
      setFile(null);
      setMessage('CV uploaded successfully.');
    } catch {
      setMessage('Upload failed.');
    }
  }

  async function handleDelete() {
    if (!confirm('Remove the current CV?')) return;
    await adminApi.deleteCV();
    setAbout({ ...about, cv_file: null });
    setMessage('CV removed.');
  }

  return (
    <AdminLayout>
      <h2 className="text-2xl font-bold text-text-primary mb-6">CV Management</h2>

      <div className="card max-w-xl">
        {about?.cv_file ? (
          <div>
            <p className="text-text-secondary text-sm mb-4">Current CV file:</p>
            <div className="flex items-center justify-between p-4 bg-bg-primary rounded-lg border border-white/5 mb-6">
              <span className="text-text-primary text-sm font-mono">{about.cv_file}</span>
              <div className="flex gap-2">
                <a href={`${API_BASE}/uploads/cv/${about.cv_file}`} download className="btn-outline text-sm py-1.5 px-3">
                  <Download size={14} /> Download
                </a>
                <button onClick={handleDelete} className="p-2 rounded-lg border border-white/10 text-red-400 hover:border-red-400 transition-all">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <p className="text-text-secondary text-sm mb-4">Replace with a new file:</p>
          </div>
        ) : (
          <p className="text-text-secondary mb-6">No CV uploaded yet. Upload a PDF file.</p>
        )}

        <div className="space-y-4">
          <input
            type="file" accept="application/pdf"
            onChange={(e) => setFile(e.target.files[0])}
            className="text-sm text-text-secondary"
          />
          {file && <p className="text-accent-cyan text-sm">{file.name} ({(file.size / 1024).toFixed(1)} KB)</p>}
          <button onClick={handleUpload} disabled={!file} className="btn-primary">
            <Upload size={16} /> Upload CV
          </button>
        </div>

        {message && <p className={`text-sm mt-4 ${message.includes('success') ? 'text-accent-green' : 'text-red-400'}`}>{message}</p>}
      </div>
    </AdminLayout>
  );
}
