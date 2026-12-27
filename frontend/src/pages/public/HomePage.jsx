import { useEffect, useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { api } from '../../api';
import PublicLayout from '../../components/layout/PublicLayout';
import SectionWrapper from '../../components/ui/SectionWrapper';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import AboutSection from './sections/AboutSection';
import ExperienceSection from './sections/ExperienceSection';
import EducationSection from './sections/EducationSection';
import ContactSection from './sections/ContactSection';

const API_BASE = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

export default function HomePage() {
  const [about, setAbout] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getAbout(), api.getSettings()])
      .then(([aboutRes, settingsRes]) => {
        setAbout(aboutRes.data.data);
        setSettings(settingsRes.data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <PublicLayout>
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center px-6 pt-24 pb-20">
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            {settings?.availability_status === 1 && (
              <span className="inline-flex items-center gap-2 bg-accent-green/10 text-accent-green border border-accent-green/20 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
                Available for hire
              </span>
            )}

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-4">
              {about?.full_name || 'Shiyka Sherifadine Nyuyfoni'}
            </h1>

            <p className="text-accent-cyan text-xl md:text-2xl font-semibold mb-6">
              {about?.professional_title || 'Software Engineer'}
            </p>

            <p className="text-text-secondary text-lg leading-relaxed mb-10 max-w-lg">
              {settings?.tagline || 'Engineering software that scales and interfaces that feel effortless.'}
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="btn-primary">
                View My Projects <ArrowRight size={18} />
              </a>
              <a href="#contact" className="btn-outline">
                Contact Me <Mail size={18} />
              </a>
              {about?.cv_file && (
                <a
                  href={`${API_BASE}/uploads/cv/${about.cv_file}`}
                  download
                  className="btn-outline"
                >
                  Download CV <Download size={18} />
                </a>
              )}
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4 mt-8">
              {settings?.github_url && (
                <a href={settings.github_url} target="_blank" rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent-cyan transition-colors duration-200" aria-label="GitHub">
                  <Github size={22} />
                </a>
              )}
              {settings?.linkedin_url && (
                <a href={settings.linkedin_url} target="_blank" rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent-cyan transition-colors duration-200" aria-label="LinkedIn">
                  <Linkedin size={22} />
                </a>
              )}
              {settings?.email && (
                <a href={`mailto:${settings.email}`}
                  className="text-text-secondary hover:text-accent-cyan transition-colors duration-200" aria-label="Email">
                  <Mail size={22} />
                </a>
              )}
            </div>
          </div>

          {/* Profile image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              <div className="absolute inset-0 rounded-full border-2 border-accent-cyan/30 animate-pulse" />
              {about?.profile_image ? (
                <img
                  src={`${API_BASE}/uploads/profile/${about.profile_image}`}
                  alt={about.full_name}
                  className="w-full h-full rounded-full object-cover border-2 border-accent-cyan/50"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-bg-secondary border-2 border-accent-cyan/20 flex items-center justify-center">
                  <span className="text-6xl font-bold text-accent-cyan/30">SsN</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* All sections */}
      <AboutSection about={about} apiBase={API_BASE} />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <EducationSection />
      <ContactSection settings={settings} />
    </PublicLayout>
  );
}
