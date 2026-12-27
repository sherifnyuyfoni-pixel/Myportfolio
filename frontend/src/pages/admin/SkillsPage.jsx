import { useEffect, useState } from 'react';
import { Plus, Trash2, Pencil } from 'lucide-react';
import { api, adminApi } from '../../api';
import AdminLayout from '../../components/layout/AdminLayout';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

export default function SkillsPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [skillForm, setSkillForm] = useState({ category_id: '', name: '', proficiency: 80, icon: '', description: '', display_order: 0 });
  const [catForm, setCatForm] = useState({ name: '', display_order: 0 });
  const [editingSkill, setEditingSkill] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => { fetchSkills(); }, []);

  async function fetchSkills() {
    try {
      const res = await api.getSkills();
      setCategories(res.data.data || []);
    } finally {
      setLoading(false);
    }
  }

  async function saveSkill(e) {
    e.preventDefault();
    try {
      if (editingSkill) {
        await adminApi.updateSkill(editingSkill.id, skillForm);
      } else {
        await adminApi.createSkill(skillForm);
      }
      setSkillForm({ category_id: '', name: '', proficiency: 80, icon: '', description: '', display_order: 0 });
      setEditingSkill(null);
      setMessage('Skill saved.');
      fetchSkills();
    } catch {
      setMessage('Failed to save skill.');
    }
  }

  async function deleteSkill(id) {
    if (!confirm('Delete this skill?')) return;
    await adminApi.deleteSkill(id);
    fetchSkills();
  }

  async function addCategory(e) {
    e.preventDefault();
    await adminApi.createCategory(catForm);
    setCatForm({ name: '', display_order: 0 });
    fetchSkills();
  }

  async function deleteCategory(id) {
    if (!confirm('Delete this category and its skills?')) return;
    await adminApi.deleteCategory(id);
    fetchSkills();
  }

  function editSkill(skill) {
    setEditingSkill(skill);
    setSkillForm({ ...skill });
  }

  return (
    <AdminLayout>
      <h2 className="text-2xl font-bold text-text-primary mb-6">Skills</h2>

      {loading ? <LoadingSpinner /> : (
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Skill form */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-primary mb-4">{editingSkill ? 'Edit Skill' : 'Add Skill'}</h3>
            <form onSubmit={saveSkill} className="space-y-4">
              <div>
                <label className="block text-sm text-text-secondary mb-2">Category</label>
                <select value={skillForm.category_id} onChange={(e) => setSkillForm({ ...skillForm, category_id: e.target.value })} className="input-field" required>
                  <option value="">Select category</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <input type="text" value={skillForm.name} onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })} placeholder="Skill name *" required className="input-field" />
              <div>
                <label className="block text-sm text-text-secondary mb-2">Proficiency: {skillForm.proficiency}%</label>
                <input type="range" min="0" max="100" value={skillForm.proficiency}
                  onChange={(e) => setSkillForm({ ...skillForm, proficiency: Number(e.target.value) })}
                  className="w-full accent-accent-cyan" />
              </div>
              {message && <p className={`text-sm ${message.includes('saved') ? 'text-accent-green' : 'text-red-400'}`}>{message}</p>}
              <div className="flex gap-3">
                <button type="submit" className="btn-primary text-sm py-2">Save Skill</button>
                {editingSkill && (
                  <button type="button" onClick={() => { setEditingSkill(null); setSkillForm({ category_id: '', name: '', proficiency: 80, icon: '', description: '', display_order: 0 }); }}
                    className="btn-outline text-sm py-2">Cancel</button>
                )}
              </div>
            </form>

            {/* Add category */}
            <div className="mt-8 pt-6 border-t border-white/5">
              <h3 className="text-base font-semibold text-text-primary mb-4">Add Category</h3>
              <form onSubmit={addCategory} className="flex gap-3">
                <input type="text" value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                  placeholder="Category name" required className="input-field" />
                <button type="submit" className="btn-primary text-sm py-2 whitespace-nowrap">
                  <Plus size={16} /> Add
                </button>
              </form>
            </div>
          </div>

          {/* Skills list */}
          <div className="space-y-4">
            {categories.map((cat) => (
              <div key={cat.id} className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-accent-cyan font-semibold">{cat.name}</h3>
                  <button onClick={() => deleteCategory(cat.id)} className="text-text-secondary hover:text-red-400 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="space-y-2">
                  {cat.skills.map((skill) => (
                    <div key={skill.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-text-primary text-sm">{skill.name}</span>
                          <span className="text-text-secondary text-xs">{skill.proficiency}%</span>
                        </div>
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-accent-cyan/60 rounded-full" style={{ width: `${skill.proficiency}%` }} />
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button onClick={() => editSkill(skill)} className="text-text-secondary hover:text-accent-cyan transition-colors">
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => deleteSkill(skill.id)} className="text-text-secondary hover:text-red-400 transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {cat.skills.length === 0 && <p className="text-text-secondary text-xs">No skills in this category.</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
