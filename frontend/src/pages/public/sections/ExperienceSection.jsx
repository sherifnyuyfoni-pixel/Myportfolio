import { useEffect, useState } from 'react';
import { Briefcase } from 'lucide-react';
import { api } from '../../../api';
import SectionWrapper from '../../../components/ui/SectionWrapper';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

export default function ExperienceSection() {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getExperiences()
      .then((res) => setExperiences(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  if (!loading && experiences.length === 0) return null;

  return (
    <SectionWrapper id="experience" className="bg-bg-secondary/30">
      <div className="text-center mb-12">
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">My professional journey</p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="relative pl-8 border-l border-white/10 space-y-10">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative">
              <div className="absolute -left-10 w-4 h-4 rounded-full bg-bg-secondary border-2 border-accent-cyan" />
              <div className="card">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-text-primary font-semibold text-lg">{exp.job_title}</h3>
                    <p className="text-accent-cyan font-medium">{exp.organization}</p>
                  </div>
                  <span className="text-text-secondary text-sm bg-bg-primary rounded px-3 py-1">
                    {formatDate(exp.start_date)} — {exp.is_current ? 'Present' : formatDate(exp.end_date)}
                  </span>
                </div>
                {exp.description && <p className="text-text-secondary text-sm leading-relaxed">{exp.description}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </SectionWrapper>
  );
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}
