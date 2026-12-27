import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute';

// Public pages
import HomePage from './pages/public/HomePage';
import ProjectDetailPage from './pages/public/ProjectDetailPage';

// Admin pages
import LoginPage from './pages/admin/LoginPage';
import DashboardPage from './pages/admin/DashboardPage';
import ProjectsPage from './pages/admin/ProjectsPage';
import SkillsPage from './pages/admin/SkillsPage';
import AboutPage from './pages/admin/AboutPage';
import ExperiencePage from './pages/admin/ExperiencePage';
import EducationPage from './pages/admin/EducationPage';
import MessagesPage from './pages/admin/MessagesPage';
import CVPage from './pages/admin/CVPage';
import SettingsPage from './pages/admin/SettingsPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />

          {/* Admin auth */}
          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
          <Route path="/admin/login" element={<LoginPage />} />

          {/* Protected admin routes */}
          <Route path="/admin/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/admin/projects" element={<ProtectedRoute><ProjectsPage /></ProtectedRoute>} />
          <Route path="/admin/skills" element={<ProtectedRoute><SkillsPage /></ProtectedRoute>} />
          <Route path="/admin/about" element={<ProtectedRoute><AboutPage /></ProtectedRoute>} />
          <Route path="/admin/experience" element={<ProtectedRoute><ExperiencePage /></ProtectedRoute>} />
          <Route path="/admin/education" element={<ProtectedRoute><EducationPage /></ProtectedRoute>} />
          <Route path="/admin/messages" element={<ProtectedRoute><MessagesPage /></ProtectedRoute>} />
          <Route path="/admin/cv" element={<ProtectedRoute><CVPage /></ProtectedRoute>} />
          <Route path="/admin/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
