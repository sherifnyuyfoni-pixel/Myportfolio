import { useEffect, useState } from 'react';
import { api } from '../../../api';
import SectionWrapper from '../../../components/ui/SectionWrapper';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

export default function SkillsSection() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getSkills()
      .then((res) => setCategories(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <SectionWrapper id="skills" className="bg-bg-secondary/30">
      <div className="text-center mb-12">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">Technologies I work with</p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((category) => (
            <div key={category.id} className="card">
              <h3 className="text-lg font-semibold text-accent-cyan mb-6">{category.name}</h3>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.id}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-text-primary font-medium">{skill.name}</span>
                      <span className="text-text-secondary text-sm">{skill.proficiency}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent-cyan rounded-full transition-all duration-700"
                        style={{ width: `${skill.proficiency}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </SectionWrapper>
  );
}
