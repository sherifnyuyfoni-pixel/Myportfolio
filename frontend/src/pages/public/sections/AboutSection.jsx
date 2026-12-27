import SectionWrapper from '../../../components/ui/SectionWrapper';

const API_BASE = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

export default function AboutSection({ about }) {
  if (!about) return null;

  return (
    <SectionWrapper id="about">
      <div className="text-center mb-12">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">The person behind the code</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Profile image */}
        <div className="flex justify-center">
          {about.profile_image ? (
            <img
              src={`${API_BASE}/uploads/profile/${about.profile_image}`}
              alt={about.full_name}
              className="w-64 h-64 rounded-2xl object-cover border border-accent-cyan/20"
            />
          ) : (
            <div className="w-64 h-64 rounded-2xl bg-bg-secondary border border-white/5 flex items-center justify-center">
              <span className="text-5xl font-bold text-accent-cyan/30">SsN</span>
            </div>
          )}
        </div>

        {/* Bio */}
        <div>
          <h3 className="text-2xl font-bold text-text-primary mb-2">{about.full_name}</h3>
          <p className="text-accent-cyan font-semibold mb-6">{about.professional_title}</p>

          {about.bio && (
            <p className="text-text-secondary leading-relaxed mb-6 whitespace-pre-line">{about.bio}</p>
          )}

          {about.career_objectives && (
            <div className="card border-l-4 border-l-accent-cyan">
              <p className="text-sm text-text-secondary font-semibold mb-1 uppercase tracking-wide">Career Objective</p>
              <p className="text-text-primary leading-relaxed">{about.career_objectives}</p>
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}
