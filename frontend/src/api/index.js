import client from './client';

// --- Public API ---
export const api = {
  getSettings: () => client.get('/settings'),
  getAbout: () => client.get('/about'),
  getProjects: () => client.get('/projects'),
  getProject: (slug) => client.get(`/projects/${slug}`),
  getSkills: () => client.get('/skills'),
  getExperiences: () => client.get('/experience'),
  getEducation: () => client.get('/education'),
  submitContact: (data) => client.post('/contact', data),
};

// --- Admin API ---
export const adminApi = {
  // Auth
  login: (data) => client.post('/auth/login', data),
  changePassword: (data) => client.put('/auth/change-password', data),

  // Dashboard
  getDashboardStats: () => client.get('/settings/admin/dashboard-stats'),

  // Settings
  updateSettings: (data) => client.put('/settings/admin', data),

  // About
  updateAbout: (data) => client.put('/about/admin', data),
  uploadCV: (data) => client.post('/about/admin/cv', data),
  deleteCV: () => client.delete('/about/admin/cv'),

  // Projects
  getAllProjects: () => client.get('/projects/admin/all'),
  createProject: (data) => client.post('/projects/admin/create', data),
  updateProject: (id, data) => client.put(`/projects/admin/${id}`, data),
  deleteProject: (id) => client.delete(`/projects/admin/${id}`),
  addProjectImage: (data) => client.post('/projects/admin/images', data),
  deleteProjectImage: (id) => client.delete(`/projects/admin/images/${id}`),

  // Skills
  createSkill: (data) => client.post('/skills/admin', data),
  updateSkill: (id, data) => client.put(`/skills/admin/${id}`, data),
  deleteSkill: (id) => client.delete(`/skills/admin/${id}`),
  createCategory: (data) => client.post('/skills/admin/categories', data),
  deleteCategory: (id) => client.delete(`/skills/admin/categories/${id}`),

  // Experience
  createExperience: (data) => client.post('/experience/admin', data),
  updateExperience: (id, data) => client.put(`/experience/admin/${id}`, data),
  deleteExperience: (id) => client.delete(`/experience/admin/${id}`),

  // Education
  createEducation: (data) => client.post('/education/admin', data),
  updateEducation: (id, data) => client.put(`/education/admin/${id}`, data),
  deleteEducation: (id) => client.delete(`/education/admin/${id}`),

  // Messages
  getMessages: () => client.get('/contact/admin'),
  toggleMessageRead: (id, is_read) => client.patch(`/contact/admin/${id}/read`, { is_read }),
  deleteMessage: (id) => client.delete(`/contact/admin/${id}`),
};
