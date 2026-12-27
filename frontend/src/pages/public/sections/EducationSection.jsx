import { useEffect, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { api } from '../../../api';
import SectionWrapper from '../../../components/ui/SectionWrapper';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

export default function EducationSection() {
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getEducation()
      .then((res) => setEducation(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  if (!loading && education.length === 0) return null;

  return (
    <SectionWrapper id="education">
      <div className="text-center mb-12">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">My academic background</p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {education.map((edu) => (
            <div key={edu.id} className="card hover:border-accent-cyan/20 transition-colors duration-200">
              <GraduationCap size={28} className="text-accent-cyan mb-4" />
              <h3 className="text-text-primary font-semibold text-lg mb-1">{edu.qualification}</h3>
              {edu.field_of_study && (
                <p className="text-accent-cyan text-sm font-medium mb-2">{edu.field_of_study}</p>
              )}
              {edu.institution && (
                <p className="text-text-secondary text-sm mb-3">{edu.institution}</p>
              )}
              {(edu.start_date || edu.end_date) && (
                <p className="text-text-secondary text-xs">
                  {formatDate(edu.start_date)} {edu.end_date || edu.is_current ? '—' : ''} {edu.is_current ? 'Present' : formatDate(edu.end_date)}
                </p>
              )}
              {edu.description && (
                <p className="text-text-secondary text-sm mt-3 leading-relaxed">{edu.description}</p>
              )}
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
