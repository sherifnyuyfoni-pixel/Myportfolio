import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { api, adminApi } from '../../api';
import AdminLayout from '../../components/layout/AdminLayout';

export default function SettingsPage() {
  const [form, setForm] = useState({
    site_title: '', tagline: '', email: '', phone: '',
    github_url: '', linkedin_url: '', twitter_url: '',
    availability_status: 1, footer_text: '', meta_description: '',
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.getSettings().then((res) => {
      if (res.data.data) setForm({ ...form, ...res.data.data });
    });
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await adminApi.updateSettings(form);
      setMessage('Settings saved successfully.');
    } catch {
      setMessage('Failed to save settings.');
    } finally {
      setSaving(false);
    }
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? (checked ? 1 : 0) : value });
  }

  return (
    <AdminLayout>
      <h2 className="text-2xl font-bold text-text-primary mb-6">Website Settings</h2>

      <form onSubmit={handleSubmit} className="card max-w-2xl space-y-5">
        <Field label="Site Title" name="site_title" value={form.site_title} onChange={handleChange} />
        <Field label="Tagline" name="tagline" value={form.tagline} onChange={handleChange} />
        <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} />
        <Field label="Phone" name="phone" value={form.phone} onChange={handleChange} />
        <Field label="GitHub URL" name="github_url" value={form.github_url} onChange={handleChange} />
        <Field label="LinkedIn URL" name="linkedin_url" value={form.linkedin_url} onChange={handleChange} />
        <Field label="Twitter URL" name="twitter_url" value={form.twitter_url} onChange={handleChange} />
        <Field label="Footer Text" name="footer_text" value={form.footer_text} onChange={handleChange} />
        <Field label="Meta Description" name="meta_description" value={form.meta_description} onChange={handleChange} textarea />

        <div className="flex items-center gap-3">
          <input
            type="checkbox" id="availability_status" name="availability_status"
            checked={form.availability_status === 1} onChange={handleChange}
            className="w-4 h-4 accent-accent-cyan"
          />
          <label htmlFor="availability_status" className="text-text-secondary text-sm">
            Show "Available for hire" badge
          </label>
        </div>

        {message && <p className={`text-sm ${message.includes('success') ? 'text-accent-green' : 'text-red-400'}`}>{message}</p>}

        <button type="submit" disabled={saving} className="btn-primary">
          <Save size={16} /> {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </AdminLayout>
  );
}

function Field({ label, name, value, onChange, type = 'text', textarea = false }) {
  return (
    <div>
      <label className="block text-sm text-text-secondary mb-2">{label}</label>
      {textarea ? (
        <textarea name={name} value={value || ''} onChange={onChange} rows={3} className="input-field resize-none" />
      ) : (
        <input type={type} name={name} value={value || ''} onChange={onChange} className="input-field" />
      )}
    </div>
  );
}
