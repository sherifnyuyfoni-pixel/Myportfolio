import { useState } from 'react';
import { Send, Mail, Phone } from 'lucide-react';
import { api } from '../../../api';
import SectionWrapper from '../../../components/ui/SectionWrapper';

export default function ContactSection({ settings }) {
  const [form, setForm] = useState({ full_name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // 'success' | 'error'
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      await api.submitContact(form);
      setStatus('success');
      setForm({ full_name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SectionWrapper id="contact" className="bg-bg-secondary/30">
      <div className="text-center mb-12">
        <h2 className="section-title">Contact Me</h2>
        <p className="section-subtitle">Let's work together</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact info */}
        <div>
          <p className="text-text-secondary leading-relaxed mb-8">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>

          <div className="space-y-4">
            {settings?.email && (
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 flex items-center justify-center">
                  <Mail size={18} className="text-accent-cyan" />
                </div>
                <a href={`mailto:${settings.email}`} className="text-text-secondary hover:text-accent-cyan transition-colors">
                  {settings.email}
                </a>
              </div>
            )}
            {settings?.phone && (
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 flex items-center justify-center">
                  <Phone size={18} className="text-accent-cyan" />
                </div>
                <a href={`tel:${settings.phone}`} className="text-text-secondary hover:text-accent-cyan transition-colors">
                  {settings.phone}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Contact form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text" name="full_name" value={form.full_name}
            onChange={handleChange} placeholder="Your name" required
            className="input-field"
          />
          <input
            type="email" name="email" value={form.email}
            onChange={handleChange} placeholder="Your email" required
            className="input-field"
          />
          <input
            type="text" name="subject" value={form.subject}
            onChange={handleChange} placeholder="Subject"
            className="input-field"
          />
          <textarea
            name="message" value={form.message}
            onChange={handleChange} placeholder="Your message" required rows={5}
            className="input-field resize-none"
          />

          {status === 'success' && (
            <p className="text-accent-green text-sm">Message sent! I'll get back to you soon.</p>
          )}
          {status === 'error' && (
            <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>
          )}

          <button type="submit" disabled={submitting} className="btn-primary w-full justify-center">
            {submitting ? 'Sending...' : (<>Send Message <Send size={16} /></>)}
          </button>
        </form>
      </div>
    </SectionWrapper>
  );
}
